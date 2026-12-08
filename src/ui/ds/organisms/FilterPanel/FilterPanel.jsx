import Button from '../../atoms/Button/Button.jsx';
import Grid from '../../atoms/Grid/Grid.jsx';
import Input from '../../atoms/Input/Input.jsx';
import Select from '../../atoms/Select/Select.jsx';
import FormField from '../../molecules/FormField/FormField.jsx';

export default function FilterPanel({ fields, register, onReset, resetLabel = 'Скинути' }) {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <Grid columns={5}>
        {fields.map((field) => (
          <FormField key={field.name} label={field.label} hint={field.hint}>
            {field.type === 'select' ? (
              <Select options={field.options} {...register(field.name)} />
            ) : (
              <Input type={field.type} placeholder={field.placeholder} min={field.min} {...register(field.name)} />
            )}
          </FormField>
        ))}
        <div className="flex items-end">
          <Button variant="secondary" className="w-full" onClick={onReset}>
            {resetLabel}
          </Button>
        </div>
      </Grid>
    </form>
  );
}
