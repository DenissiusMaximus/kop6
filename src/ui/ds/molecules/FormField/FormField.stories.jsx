import Input from '../../atoms/Input/Input.jsx';
import Select from '../../atoms/Select/Select.jsx';
import Stack from '../../atoms/Stack/Stack.jsx';
import FormField from './FormField.jsx';

export default {
  title: 'Molecules/FormField',
  component: FormField,
  tags: ['autodocs'],
  args: { label: 'Пошук країни', hint: 'Введіть частину назви' },
  render: (args) => (
    <FormField {...args}>
      <Input placeholder="Ukraine" />
    </FormField>
  ),
};

export const WithHint = {};

export const WithError = {
  args: { hint: undefined, error: 'Поле обов’язкове' },
  render: (args) => (
    <FormField {...args}>
      <Input invalid placeholder="Ukraine" />
    </FormField>
  ),
};

export const WithSelect = {
  args: { label: 'Континент', hint: undefined },
  render: (args) => (
    <Stack>
      <FormField {...args}>
        <Select
          options={[
            { value: 'all', label: 'Усі' },
            { value: 'europe', label: 'Європа' },
          ]}
        />
      </FormField>
    </Stack>
  ),
};
