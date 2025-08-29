import { formStyles } from 'styles/formStyles';

export const CustomModalHeader = ({ title }: { title?: string }) => {
  const { classes } = formStyles();
  return (
    <div className={`text-2xl font-semibold ${classes.formHeading}`}>
      {title}
    </div>
  );
};
