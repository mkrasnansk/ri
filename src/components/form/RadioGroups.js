"use client";

import { Label } from "./Label";
import { RadioGroup, RadioGroupItem } from "./Radio";

export default function RadioGroups({ onValueChange, defaultValue, data, id, name }) {
	return (
		<>
			<RadioGroup name={name} id={id} onValueChange={onValueChange} defaultValue={defaultValue}>
				{data?.length > 0 &&
					data &&
					data?.map((item, index) => (
						<div key={index} className="flex items-center space-x-2">
							<RadioGroupItem value={item.value} id={item.value} />
							<Label htmlFor={item.value}>{item.name}</Label>
						</div>
					))}
			</RadioGroup>
		</>
	);
}
