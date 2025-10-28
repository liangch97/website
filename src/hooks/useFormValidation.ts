import { zodResolver } from '@hookform/resolvers/zod';
import { FieldValues, useForm, UseFormProps, UseFormReturn } from 'react-hook-form';
import { z } from 'zod';

export const useFormValidation = <TSchema extends z.ZodType<any, any, any>>(
  schema: TSchema,
  options?: Omit<UseFormProps<z.infer<TSchema>>, 'resolver'>
): UseFormReturn<z.infer<TSchema>> => {
  return useForm<z.infer<TSchema>>({
    ...options,
    resolver: zodResolver(schema),
  });
};
