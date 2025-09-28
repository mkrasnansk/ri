import React, { useEffect, useRef } from "react";
import { Virtuoso } from "react-virtuoso";

const InnerItem = React.memo(({ children }) => {
	return <div className="w-full h-full">{children}</div>;
});
InnerItem.displayName = "InnerItem";

export const MenuList = ({ options, children, getValue, ...rest }) => {
	const isLoginPage = rest.selectProps.isLoginPage;
	const isSegments = rest.selectProps.isSegments;
	const virtuosoRef = useRef(null);
	const [option] = getValue();

	useEffect(() => {
		if (virtuosoRef?.current) {
			let selectedOptionIndex = 0;

			if (option) {
				selectedOptionIndex = options.findIndex((item) => item.value === option.value);
			}

			virtuosoRef.current.scrollToIndex({
				index: selectedOptionIndex,
				align: "start",
				behavior: "auto",
			});
		}
	}, [children, virtuosoRef, options, option]);

	const numberOfOptions = children.length;
	const optionHeight = 34;
	const height = numberOfOptions > 10 ? optionHeight * 10 : numberOfOptions * optionHeight;

	return Array.isArray(children) ? (
		<Virtuoso
			className={`z-50 ${isLoginPage && "scrollbar-light"}`}
			ref={virtuosoRef}
			style={{
				height: `${height}px`,
				maxHeight: "200px",
				width: "max-content",
				minWidth: "100%",
				zIndex: 9999,
				backgroundColor: isLoginPage ? "#ffffff" : "var(--backgrounds-primary)",
				color: isLoginPage
					? "#515A67"
					: isSegments
					? "var(--texts-on-basic-subdued-base)"
					: "var(--texts-on-basic-white-intense)",
				fontSize: "14px",
				lineHeight: "20px",
				borderRadius: "calc(var(--radius) - 4px)",
				border: isLoginPage ? "1px solid #e8eaed" : "none",
			}}
			totalCount={children.length}
			itemContent={(index) => <InnerItem>{children[index]}</InnerItem>}
		/>
	) : (
		<div className="z-50 w-max min-w-[100%] h-full scrollbar-light">{children}</div>
	);
};
