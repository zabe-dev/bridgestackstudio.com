"use client";

import { InputHTMLAttributes, ReactNode, TextareaHTMLAttributes, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { IconLoader2 } from "@tabler/icons-react";
import { FieldError, useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

const formSchema = z.object({
	name: z
		.string()
		.min(1, "Please enter your full name")
		.min(2, "Name must be at least 2 characters long")
		.max(32, "Name must be less than 32 characters"),
	email: z.string().min(1, "Email address is required").email("Please enter a valid email address"),
	phone: z.string().min(1, "Phone number is required").min(10, "Please enter a valid phone number"),
	company: z
		.string()
		.max(32, "Company name must be less than 32 characters")
		.optional()
		.or(z.literal("")),
	website: z
		.string()
		.optional()
		.refine((val) => !val || val === "" || z.string().url().safeParse(val).success, {
			message: "Please enter a valid website URL (e.g., https://example.com)",
		}),
	message: z
		.string()
		.min(1, "Please enter your message")
		.min(10, "Message must be at least 10 characters long")
		.max(500, "Message must be less than 500 characters"),
});

type FormData = z.infer<typeof formSchema>;

interface ButtonProps {
	children: ReactNode;
	disabled?: boolean;
	className?: string;
	onClick?: () => void;
}

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "className"> {
	error?: FieldError;
}

interface TextareaProps
	extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "className" | "rows"> {
	error?: FieldError;
}

interface FormLabelProps {
	children: ReactNode;
	required?: boolean;
}

interface FormMessageProps {
	children?: string;
}

const Button = ({ children, disabled, className = "", onClick }: ButtonProps) => (
	<button
		type="button"
		disabled={disabled}
		onClick={onClick}
		className={`border-primary/20 bg-primary text-background hover:bg-primary/90 rounded-xl border-2 px-8 py-4 font-semibold tracking-wide shadow-md transition-all hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
	>
		{children}
	</button>
);

const Input = ({ error, ...props }: InputProps) => (
	<input
		className={`bg-background focus:border-primary focus:ring-primary/50 w-full rounded-xl border px-4 py-3 text-base transition-all placeholder:text-sm focus:ring-2 focus:outline-none md:text-lg ${
			error ? "border-red-500 focus:border-red-500 focus:ring-red-500/50" : "border-foreground/20"
		}`}
		{...props}
	/>
);

const Textarea = ({ error, ...props }: TextareaProps) => (
	<textarea
		rows={5}
		className={`bg-background focus:border-primary focus:ring-primary/50 w-full resize-none rounded-xl border px-4 py-3 text-base transition-all placeholder:text-sm focus:ring-2 focus:outline-none md:text-lg ${
			error ? "border-red-500 focus:border-red-500 focus:ring-red-500/50" : "border-foreground/20"
		}`}
		{...props}
	/>
);

const PhoneInput = ({ error, ...props }: InputProps) => (
	<Input type="tel" placeholder="+1 (555) 123-4567" error={error} {...props} />
);

const FormLabel = ({ children, required }: FormLabelProps) => (
	<label className="text-foreground/90 mb-2 block text-sm font-semibold tracking-wide md:text-base">
		{children}
		{required && <span className="text-primary ml-1">*</span>}
	</label>
);

const FormMessage = ({ children }: FormMessageProps) => {
	if (!children) return null;
	return <p className="mt-1 text-sm font-medium text-red-500">{children}</p>;
};

export default function ContactForm() {
	const [isSubmitting, setIsSubmitting] = useState(false);

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
		watch,
	} = useForm<FormData>({
		resolver: zodResolver(formSchema),
		defaultValues: {
			name: "",
			email: "",
			phone: "",
			company: "",
			website: "",
			message: "",
		},
	});

	const onSubmit = async (values: FormData) => {
		setIsSubmitting(true);

		try {
			const response = await fetch("/api/resend", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({
					name: values.name,
					email: values.email,
					phone: values.phone,
					message: values.message,
					company: values.company,
					website: values.website,
					subject: `${values.name} (${values.phone})`,
				}),
			});

			if (!response.ok) {
				const errorData = await response.json();
				throw new Error(errorData.error || "Failed to send message");
			}

			const result = await response.json();
			// eslint-disable-next-line no-console
			console.log("Email sent successfully:", result);

			toast.success("Your message has been sent successfully. We'll get back to you soon!");
			reset();
		} catch (error) {
			// eslint-disable-next-line no-console
			console.error("Form submission error:", error);

			if (error instanceof Error) {
				toast.error(error.message);
			} else {
				toast.error("Failed to send your message. Please try again or contact us directly.");
			}
		} finally {
			setIsSubmitting(false);
		}
	};
	const messageLength = watch("message")?.length || 0;

	return (
		<div id="contact" className="mx-auto w-full py-12">
			<div className="space-y-8">
				<div>
					<FormLabel required>Full Name</FormLabel>
					<Input {...register("name")} placeholder="Enter your full name" error={errors.name} />
					<FormMessage>{errors.name?.message}</FormMessage>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div>
						<FormLabel required>Email Address</FormLabel>
						<Input
							{...register("email")}
							type="email"
							placeholder="hello@example.com"
							error={errors.email}
						/>
						<FormMessage>{errors.email?.message}</FormMessage>
					</div>
					<div>
						<FormLabel required>Phone Number</FormLabel>
						<PhoneInput {...register("phone")} error={errors.phone} />
						<FormMessage>{errors.phone?.message}</FormMessage>
					</div>
				</div>

				<div className="grid grid-cols-1 gap-6 md:grid-cols-2">
					<div>
						<FormLabel>Company Name</FormLabel>
						<Input
							{...register("company")}
							placeholder="Enter your company name"
							error={errors.company}
						/>
						<FormMessage>{errors.company?.message}</FormMessage>
					</div>
					<div>
						<FormLabel>Website URL</FormLabel>
						<Input
							{...register("website")}
							type="url"
							placeholder="https://example.com"
							error={errors.website}
						/>
						<FormMessage>{errors.website?.message}</FormMessage>
					</div>
				</div>

				<div>
					<FormLabel required>Message</FormLabel>
					<Textarea
						{...register("message")}
						placeholder="Tell us the details of your inquiry..."
						error={errors.message}
					/>
					<div className="mt-2 flex items-center justify-between">
						<FormMessage>{errors.message?.message}</FormMessage>
						<span
							className={`text-sm font-medium ${
								messageLength > 800 ? "text-red-500" : "text-foreground/70"
							}`}
						>
							{messageLength}/500 characters
						</span>
					</div>
				</div>

				<div className="flex w-full justify-start lg:justify-end">
					<Button
						disabled={isSubmitting}
						className="text-background w-full px-6 text-sm lg:w-auto lg:px-8 lg:text-base"
						onClick={handleSubmit(onSubmit)}
					>
						{isSubmitting ? (
							<div className="flex items-center gap-4">
								<IconLoader2 className="h-4 w-4 animate-spin" />
								Sending message...
							</div>
						) : (
							"Send message"
						)}
					</Button>
				</div>
			</div>
		</div>
	);
}
