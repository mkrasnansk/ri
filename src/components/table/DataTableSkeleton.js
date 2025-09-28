
const DataTableSkeleton = ({ numOfFilters = 5 }) => {
	return (
		<div className="animate-pulse">
			<div className="mb-6">
				<div className="p-6 mb-1 bg-backgrounds-primary">
					<div className="flex flex-col gap-y-4">
						<div className="flex flex-row justify-between divide-x-2 divide-borders-basic-subdued">
							<div className="flex flex-wrap items-center gap-4 pr-6 sm:pr-0">
								{Array.from({ length: numOfFilters }, (x, i) => i).map((item, index) => (
									<div key={index} className="flex-grow-[2]">
										<div className="px-10 py-4 bg-surfaces-brand-muted rounded" />
									</div>
								))}
							</div>

							<div className="px-32 py-5 bg-surfaces-brand-muted rounded" />
						</div>

						<div className="w-full bg-surfaces-brand-muted rounded h-[700px]" />

						<div className="flex flex-col justify-between space-y-2 sm:flex-row sm:space-y-0">
							<div className="px-20 py-4 bg-surfaces-brand-muted rounded" />

							<div className="py-4 bg-surfaces-brand-muted rounded px-36" />

							<div className="px-16 py-4 bg-surfaces-brand-muted rounded" />
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default DataTableSkeleton;
