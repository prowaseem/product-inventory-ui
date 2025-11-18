"use client";

import { useEffect } from "react";
import { useForm, FieldValues } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const formSchema = z.object({
  username: z.string().optional(),
  package: z.number().optional(),
});

type FormSchema = z.infer<typeof formSchema>;

export default function FormTest() {
  const { handleSubmit, register, watch, getValues } = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
  });

  useEffect(() => {
    const subscription = watch(() => {
      const values = getValues();
      console.log('values', values);
    });
    return () => subscription.unsubscribe();
  }, [watch, getValues]);

  const onSubmit = (data: FormSchema) => {
    console.log("submitted values", data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register("username")} />
      <select {...register("package")}>
        <option value="1">Package 1</option>
        <option value="2">Package 2</option>
        <option value="3">Package 3</option>
      </select>
    </form>
  );
}
