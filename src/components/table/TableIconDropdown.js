"use client";
import { Fragment } from "react";
import { Menu, Transition } from "@headlessui/react";
import { EllipsisHorizontalIcon } from "@heroicons/react/20/solid";
import { classNames } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function TableIconDropdown({ options, id, handleDuplicate, handleDelete }) {
	const pathname = usePathname();
	return (
		<Menu as="div" className="relative inline-block text-left">
			<div>
				<Menu.Button className="flex items-center text-gray-400 bg-gray-100 rounded-full hover:text-gray-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-100">
					<span className="sr-only">Open actions</span>
					<EllipsisHorizontalIcon className="w-5 h-5" aria-hidden="true" />
				</Menu.Button>
			</div>

			<Transition
				as={Fragment}
				enter="transition ease-out duration-100"
				enterFrom="transform opacity-0 scale-95"
				enterTo="transform opacity-100 scale-100"
				leave="transition ease-in duration-75"
				leaveFrom="transform opacity-100 scale-100"
				leaveTo="transform opacity-0 scale-95"
			>
				<Menu.Items className="absolute right-0 z-10 w-40 mt-2 origin-top-right bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
					<div className="py-1">
						{options?.map((option, i) =>
							option.type === "link" ? (
								<Menu.Item key={i}>
									<Link
										href={`${pathname}/${id}`}
										className="flex items-center px-4 py-2 text-sm group hover:bg-foreground/10"
									>
										{option.icon}
										{option.name}
									</Link>
								</Menu.Item>
							) : (
								<Menu.Item key={i}>
									<button
										aria-label="btn"
										className="flex items-center w-full px-4 py-2 text-sm group hover:bg-foreground/10"
										onClick={option.action === "delete" ? handleDelete : handleDuplicate}
									>
										{option.icon}
										{option.name}
									</button>
								</Menu.Item>
							)
						)}
					</div>
				</Menu.Items>
			</Transition>
		</Menu>
	);
}
