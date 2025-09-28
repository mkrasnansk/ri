import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
export function NoResults({ addedInfo, emptyTexts }) {
  return (
    <div className="flex flex-col gap-3 items-center justify-center my-10">
      <MagnifyingGlassIcon className="size-10 text-icons-on-basic-subdued-light" />
      <p className="font-semibold text-sm text-texts-on-basic-white-intense">
        {!!emptyTexts ? emptyTexts.title : "table.noResults"}
      </p>
      {!!emptyTexts?.description && (
        <p className="text-texts-on-basic-white-base text-sm font-normal w-[300px]">
          {emptyTexts.description}
        </p>
      )}
      {addedInfo && (
        <p className="text-sm text-icons-on-basic-white-base">{addedInfo}</p>
      )}
    </div>
  );
}
