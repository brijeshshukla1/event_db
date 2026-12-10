import * as formFieldsService from './formFields.service.js';

export async function listFormFields(req, res) {
  const formFields = await formFieldsService.listFormFields(req.event.id);
  res.json({ formFields });
}

export async function saveFormFields(req, res) {
  const formFields = await formFieldsService.saveFormFields(req.event.id, req.body.formFields);
  res.json({ formFields });
}
