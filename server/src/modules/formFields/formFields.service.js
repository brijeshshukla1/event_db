import { prisma } from '../../lib/prisma.js';
import { AppError } from '../../lib/AppError.js';

const FORM_FIELD_FIELDS = { id: true, label: true, type: true, required: true, options: true, position: true };

export function listFormFields(eventId, db = prisma) {
  return db.formField.findMany({
    where: { eventId, archivedAt: null },
    select: FORM_FIELD_FIELDS,
    orderBy: { position: 'asc' },
  });
}

// Removed fields that some registration has answered. answers is JSONB keyed by field id (decision 5).
async function findAnsweredFieldIds(tx, eventId, formFieldIds) {
  const rows = await tx.$queryRaw`
    SELECT DISTINCT answer_key AS id
    FROM registrations, jsonb_object_keys(answers) AS answer_key
    WHERE event_id = ${eventId} AND answer_key = ANY(${formFieldIds})`;
  return new Set(rows.map((row) => row.id));
}

// One transaction, so a failure halfway can't leave the form half-saved.
export function saveFormFields(eventId, formFields) {
  return prisma.$transaction(async (tx) => {
    const current = await tx.formField.findMany({ where: { eventId, archivedAt: null }, select: { id: true } });
    const currentIds = new Set(current.map((formField) => formField.id));
    const sentIds = new Set(formFields.filter((formField) => formField.id).map((formField) => formField.id));

    // Also catches ids of other events, so one event's form can't rewrite another's fields.
    if ([...sentIds].some((id) => !currentIds.has(id))) {
      throw new AppError(400, 'This form was changed elsewhere. Reload the page and try again');
    }

    const removedIds = [...currentIds].filter((id) => !sentIds.has(id));
    if (removedIds.length > 0) {
      const answeredIds = await findAnsweredFieldIds(tx, eventId, removedIds);
      // Decision 4: archive rather than delete, so old answers keep their question label and CSV column.
      await tx.formField.updateMany({ where: { id: { in: [...answeredIds] } }, data: { archivedAt: new Date() } });
      await tx.formField.deleteMany({ where: { id: { in: removedIds.filter((id) => !answeredIds.has(id)) } } });
    }

    for (const [position, { id, ...formField }] of formFields.entries()) {
      if (id) {
        await tx.formField.update({ where: { id }, data: { ...formField, position } });
      } else {
        await tx.formField.create({ data: { ...formField, eventId, position } });
      }
    }

    return listFormFields(eventId, tx);
  });
}
