"use client";

import { cn } from "@/lib/utils";
import { useFormStatus } from "react-dom";
import { Spinner } from "../Spinner";

export default function SubmitButton({ className, name, loadingName, type = "submit", children, disabled }) {
	const { pending } = useFormStatus();
	return (
		<button
			aria-label="btn"
			type={type}
			disabled={pending || disabled}
			className={cn(
				"py-2.5 px-3 font-semibold leading-5 rounded bg-texts-basic-intense w-fit text-backgrounds-primary flex gap-2 items-center disabled:cursor-not-allowed",
				className,
				{
					"opacity-50 cursor-not-allowed": pending,
				}
			)}
		>
			{pending && <Spinner className="size-4" />}
			{pending ? loadingName : children ? children : name}
		</button>
	);
}
