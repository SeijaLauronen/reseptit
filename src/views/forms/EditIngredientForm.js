import React from 'react';
import EditForm from './EditForm';

const EditIngredientForm = ({ onSave, onCancel, onDelete, isOpen, children }) => (
  <EditForm
    isOpen={isOpen}
    onSave={onSave}
    onCancel={onCancel}
    onDelete={onDelete}
  >
    {children}
  </EditForm>
);

export default EditIngredientForm;