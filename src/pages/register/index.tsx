import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form } from "@/components/ui/form";
import { Button } from "@/components/ui/button";

import { signupSchema, type SignupFormValues } from "@/schemas/signup.schema";

import { FormInput } from "@/components/form/FormInput";
import { FormPassword } from "@/components/form/FormPassword";
import { FormSelect } from "@/components/form/FormSelect";
import { FormTextarea } from "@/components/form/FormTextarea";

const Register = () => {
  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      role: "",
      bio: "",
    },
  });

  const onSubmit = (values: SignupFormValues) => {
    console.log("Signup Data:", values);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-full max-w-lg bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

            <FormInput
              name="fullName"
              label="Full Name"
              control={form.control}
              placeholder="John Doe"
            />

            <FormInput
              name="email"
              label="Email"
              type="email"
              control={form.control}
              placeholder="john@email.com"
            />

            <FormInput
              name="phone"
              label="Phone"
              control={form.control}
              placeholder="+92 300 0000000"
            />

            <FormPassword
              name="password"
              label="Password"
              control={form.control}
            />

            <FormSelect
              name="role"
              label="Role"
              control={form.control}
              options={[
                { label: "Admin", value: "admin" },
                { label: "User", value: "user" },
              ]}
            />

            <FormTextarea
              name="bio"
              label="Bio"
              placeholder="Tell us about yourself..."
              control={form.control}
            />

            <Button type="submit" className="w-full">
              Create Account
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
};

export default Register;
