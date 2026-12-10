import bcrypt from 'bcrypt';
import { Prisma } from '@prisma/client';
import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';

const BCRYPT_COST = 10;

// Every response goes through this select, so passwordHash can never leak by accident.
export const ORGANIZATION_FIELDS = {
  id: true,
  name: true,
  email: true,
  phone: true,
  logoUrl: true,
  description: true,
};

export async function signup({ password, ...details }, logoUrl) {
  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

  try {
    return await prisma.organization.create({
      data: { ...details, passwordHash, logoUrl },
      select: ORGANIZATION_FIELDS,
    });
  } catch (error) {
    // Rely on the unique index instead of checking first: two signups at once can't both pass.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
      throw new AppError(409, 'An organization with this email already exists');
    }
    throw error;
  }
}

export async function login({ email, password }) {
  const organization = await prisma.organization.findUnique({ where: { email } });
  const isMatch = organization && (await bcrypt.compare(password, organization.passwordHash));

  // Same message for both cases, so the form doesn't reveal which emails are registered.
  if (!isMatch) throw new AppError(401, 'Incorrect email or password');

  return Object.fromEntries(Object.keys(ORGANIZATION_FIELDS).map((field) => [field, organization[field]]));
}

export function getOrganization(orgId) {
  return prisma.organization.findUnique({ where: { id: orgId }, select: ORGANIZATION_FIELDS });
}
