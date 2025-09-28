"use client";
import {
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  createRow as coreCreateRow,
  getMemoOptions,
  memo,
} from "@tanstack/table-core";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import { cn, normalizeForSearch } from "@/libs/utils";
import { getCols } from "@/store/features/columns/colSlice";
import {
  getCachedFilter,
  setFilter,
} from "@/store/features/filters/filtersSlice";
import { setSort } from "@/store/features/sorts/sortsSlice";
import { flexRender } from "@tanstack/react-table";
import { debounce, isEmpty } from "lodash-es";
import CustomScrollbar from "./CustomScrollbar";
import DataTablePagination from "./DataTablePagination";
import { NoResults } from "./NoResults";
import TableFilters from "./TableFilters";

const getSearchingSrings = (rawdata) => {
  try {
    const resultData = rawdata.map((item) => {
      Object.values(item).forEach((value, idx) => {
        if (
          typeof value === "string" &&
          !Object.keys(item)[idx].includes("_searching")
        ) {
          item[`${Object.keys(item)[idx]}_searching`] =
            normalizeForSearch(value);
        }
      });
      return item;
    });
    return resultData;
  } catch (error) {
    return rawdata;
  }
};
const defaultConfig = {
  switchView: false,
  addMoreFilters: false,
};

//  v accessRows používame createRowWithSearch
function createRowWithSearch(
  table,
  id,
  original,
  index,
  depth,
  values,
  parentId
) {
  const enrichedOriginal = getSearchingSrings([original])[0]; // utilita vráti pole
  return coreCreateRow(
    table,
    id,
    enrichedOriginal, // -> už modifikovaný objekt
    index,
    depth,
    values,
    parentId
  );
}

export function getCoreRowModelWithSearch() {
  return (table) =>
    memo(
      () => [table.options.data],
      (data) => {
        const rowModel = {
          rows: [],
          flatRows: [],
          rowsById: {},
        };

        const accessRows = (originalRows, depth = 0, parentRow) => {
          const rows = [];

          for (let i = 0; i < originalRows.length; i++) {
            const row = createRowWithSearch(
              table,
              table._getRowId(originalRows[i], i, parentRow),
              originalRows[i],
              i,
              depth,
              undefined,
              null,
              parentRow?.id
            );

            rowModel.flatRows.push(row);
            rowModel.rowsById[row.id] = row;
            rows.push(row);

            // rekurzívne sub-rows
            if (table.options.getSubRows) {
              row.originalSubRows = table.options.getSubRows(
                originalRows[i],
                i
              );
              if (row.originalSubRows?.length) {
                row.subRows = accessRows(row.originalSubRows, depth + 1, row);
              }
            }
          }
          return rows;
        };

        rowModel.rows = accessRows(data);
        return rowModel;
      },
      getMemoOptions(table.options, "debugTable", "getRowModel", () =>
        table._autoResetPageIndex()
      )
    );
}
function skInsensitiveFilter(row, columnId, filterValue) {
  const needle = normalizeForSearch(String(filterValue));

  const haystack =
    row.original[`${columnId}_searching`] ??
    normalizeForSearch(String(row.getValue(columnId)));

  return haystack.includes(needle);
}

export function DataTable({
  columns,
  data,
  enableCardView = false,
  component: Component,
  config = defaultConfig,
  hiddenFilters,
  filters,
  onValueChange,
  tableName,
  sortByOptions,
  globalFilteringFn = () => {},
  maxColumnsBeforeExpand = 7,
  initialSorting = null,
  initialPagination = null,
  columnVisibilitySettings,
  isCustomScrollbar = true,
  isInModal = false, // vyuzije sa scroll bar modalu namiesto CustomScrollbar
  className,
  classTable,
  tfoot = true,
  tHead = true,
  cellClassNames,
  divider,
  striped = true,
  filterTooltip,
  emptyTexts = null,
  renderFn = null,
  emptyComponent,
  customFilterComponent,
  customVisiblity,
}) {
  const [sorting, setSorting] = useState(
    initialSorting ? [initialSorting] : []
  );
  const defaultSearchValue = useSelector((state) =>
    getCachedFilter(state, tableName)
  );
  const filtersCache = useSelector((state) => state.filtersCache.data);
  const [filtering, setFiltering] = useState(defaultSearchValue);
  const [enabled, setEnabled] = useState(false);
  const [rowSelection, setRowSelection] = useState({});
  const [pagination, setPagination] = useState(
    !!initialPagination
      ? initialPagination
      : {
          pageIndex: 0,
          pageSize: 15,
        }
  );
  const tableContainerRef = useRef(null);
  const tableRef = useRef(null);
  const observerRef = useRef(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [scrollbarWidth, setScrollbarWidth] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [showCustomScrollbar, setShowCustomScrollbar] = useState(false);
  const [isScrollbarHidden, setIsScrollbarHidden] = useState(false);

  const dispatch = useDispatch();

  const cols = useSelector((state) => getCols(state, tableName));

  const initialColumnVisibility = useMemo(
    () => ({
      ...cols?.basicColumns?.reduce((acc, column) => {
        acc[column.colId] = !!column?.enabled
          ? column.enabled
          : column.disabled;
        return acc;
      }, {}),
      ...cols?.smartColumns?.reduce((acc, column) => {
        acc[column.colId] = !!column?.enabled
          ? column.enabled
          : column.disabled;
        return acc;
      }, {}),
    }),
    [cols]
  );

  const [columnVisibility, setColumnVisibility] = useState(
    initialColumnVisibility
  );
  const searchingg = columns.filter((e) =>
    !!e?.accessorKey ? e?.accessorKey.includes("searching") : false
  );

  const handleFilteringChange = useCallback(
    debounce((val) => {
      dispatch(
        setFilter({
          filterName: tableName,
          options: filtering,
        })
      );
      setFiltering(val);
    }, 800),
    [filtering]
  );

  const table = useReactTable({
    data,
    columns,
    state: {
      columnVisibility: {
        ...(!isEmpty(columnVisibility) ? columnVisibility : {}),
        ...(!!searchingg?.length
          ? searchingg?.reduce((acc, e) => {
              acc[e.accessorKey] = false;
              return acc;
            }, {})
          : []),
      },
      globalFilter: defaultSearchValue ?? filtering,
      sorting,
      pagination: initialPagination ?? pagination,
      rowSelection,
    },
    onGlobalFilterChange: handleFilteringChange,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModelWithSearch(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    enableMultiSort: true,
    onColumnVisibilityChange: setColumnVisibility,
    enableGlobalFilter: true,
    manualFiltering: false, // manual filtering
    filterFns: {
      skInsensitive: skInsensitiveFilter,
    },
    globalFilterFn: "skInsensitive",
  });

  useEffect(() => {
    setColumnVisibility(initialColumnVisibility);
  }, [cols, initialColumnVisibility]);

  useEffect(() => {
    dispatch(
      setSort({
        tableName: tableName,
        options: sorting[0] ?? null,
      })
    );
  }, [sorting]);

  useEffect(() => {
    if (table.getVisibleLeafColumns().length > maxColumnsBeforeExpand) {
      const column = table
        .getHeaderGroups()[0]
        .headers.find((x) => x.id === "actions").column;
      if (
        column.getIsPinned() &&
        table.getVisibleLeafColumns().length >
          maxColumnsBeforeExpand <=
          maxColumnsBeforeExpand
      ) {
        column.pin(false);
      } else {
        column.pin("right");
      }
    }
  }, [table]);

  useEffect(() => {
    if (isCustomScrollbar) {
      const updateDimensions = () => {
        if (tableContainerRef.current && tableRef.current) {
          const { clientWidth, scrollWidth } = tableContainerRef.current;
          setContainerWidth(clientWidth);
          setScrollbarWidth(
            Math.min(clientWidth, (clientWidth / scrollWidth) * clientWidth)
          );
        }
      };

      updateDimensions();
      window.addEventListener("resize", updateDimensions);
      return () => window.removeEventListener("resize", updateDimensions);
    }
  }, [isCustomScrollbar]);

  useEffect(() => {
    if (tableContainerRef.current && tableRef.current) {
      const { width: containerWidth } =
        tableContainerRef.current.getBoundingClientRect();
      const { width: tableWidth } = tableRef.current.getBoundingClientRect();
      if (tableWidth > containerWidth - 48) {
        setShowCustomScrollbar((prev) => true);
      } else {
        setShowCustomScrollbar((prev) => false);
      }
    }
  }, [tableContainerRef.current, tableRef.current]);

  useEffect(() => {
    if (isCustomScrollbar) {
      const observer = new IntersectionObserver(
        ([entry]) => {
          setIsScrollbarHidden((prev) => entry.isIntersecting);
        },
        {
          root: null,
          rootMargin: "0px",
          threshold: 0.25,
        }
      );
      if (observerRef.current) {
        observer.observe(observerRef.current);
      }

      return () => {
        if (observerRef.current) {
          observer.unobserve(observerRef.current);
        }
      };
    }
  }, [isCustomScrollbar]);

  const getCommonPinningStyles = (column, index, header) => {
    const isPinned = column.getIsPinned();
    if (isPinned) {
      return {
        left: isPinned === "left" ? `${column.getStart("left")}px` : undefined,
        right:
          isPinned === "right" ? `${column.getAfter("right")}px` : undefined,
        position: isPinned ? "sticky" : "relative",
        width: column.getSize(),
        zIndex: isPinned ? 1 : 0,
        backgroundColor: striped
          ? index % 2 === 0
            ? "var(--gray-200)"
            : "var(--gray-300)"
          : "var(--gray-200)",
      };
    }
  };
  const filterNames = filters?.map((e) => e.filterName) ?? [];
  const hasFilter = filterNames.find((e) => filtersCache[e]);

  const handleScroll = () => {
    if (tableContainerRef.current && tableRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } =
        tableContainerRef.current;
      const scrollRatio = scrollLeft / (scrollWidth - clientWidth);
      setScrollPosition(scrollRatio * (containerWidth - scrollbarWidth));
    }
  };
  const tableView = () => {
    if (!table.getRowModel().rows.length) {
      return (
        <table
          className="w-full  overflow-x-scroll min-h-[300px]"
          id={tableName}
        >
          <tbody>
            <tr>
              <td colSpan={columns.length} className="h-24 text-center">
                {!!emptyComponent && !filtering && !hasFilter ? (
                  emptyComponent()
                ) : (
                  <NoResults emptyTexts={emptyTexts} />
                )}
              </td>
            </tr>
          </tbody>
        </table>
      );
    }

    return (
      <div >
        <table
          ref={tableRef}
          className={cn(
            "px-4",
            striped ? " [&>tbody>*:nth-child(even)]:bg-gray-100/30  px-4" : "",
            classTable
          )}
          style={{
            width: "100%",
          }}
          id={tableName}
        >
          <thead className="text-black  border-b-4 border-gray-100/55 [&>tr>th]:pb-4">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id} className="align-center">
                {headerGroup.headers.map((header) => {
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      disabled
                      className={cn(
                        "px-4 pb-2 text-xs font-semibold text-left text-balance "
                      )}
                      style={{ ...getCommonPinningStyles(header.column, 0) }}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, idx) => (
              <tr
                key={row.id}
                data-state={row.getIsSelected() ? "selected" : undefined}
                className="text-sm whitespace-nowrap  "
              >
                {row.getVisibleCells().map((cell, index) => {
                  return (
                    <td
                      className={cn("px-4 py-2 bg-inherit ", cellClassNames)}
                      key={cell.id}
                      style={{
                        width: cell.column.getSize(),
                        ...getCommonPinningStyles(cell.column, idx),
                      }}
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const cardView = () => {
    if (!table.getRowModel().rows.length) {
      return <NoResults />;
    }

    return (
      <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-3 md:grid-cols-2">
        {table.getRowModel().rows.map((row, index) => (
          <Component key={index} data={row.original}></Component>
        ))}
      </div>
    );
  };

  return (
    <div className="xl:max-w-[calc(100vw-336px)]  bg-gray-100/55 rounded-lg">
      {tHead && (
        <div className="w-full px-6 py-4 mb-1  ">
          <TableFilters
            value={filtering}
            searchOnChange={(value) => {
              setFiltering(String(value));
            }}
            table={table}
            filters={filters}
            filterTooltip={filterTooltip}
            hiddenFilters={hiddenFilters}
            config={config}
            enableCardView={enabled}
            setEnableCardView={setEnabled}
            onValueChange={onValueChange}
            tableName={tableName}
            sortByOptions={sortByOptions}
            customFilterComponent={customFilterComponent}
          />
        </div>
      )}
      <div
        ref={tableContainerRef}
        onScroll={isCustomScrollbar ? handleScroll : () => null}
        className={cn(
          "",
          isCustomScrollbar ? "overflow-x-auto" : "",
          className
        )}
      >
        <div className="mb-3 rounded-b-lg ">
          <div
            className={cn(
              "w-full  ",
              isCustomScrollbar || !!isInModal ? "" : "overflow-x-auto"
            )}
          >
            {renderFn !== null
              ? renderFn(table)
              : !enabled
              ? tableView()
              : cardView()}
          </div>
          {isCustomScrollbar && (
            <div
              ref={observerRef}
              style={{
                width: `${tableRef?.current?.getBoundingClientRect().width}px`,
              }}
              className={`h-[2px] bg-transparent`}
            />
          )}
        </div>
      </div>
      {isCustomScrollbar && showCustomScrollbar && (
        <CustomScrollbar
          containerWidth={containerWidth}
          scrollbarWidth={scrollbarWidth}
          scrollPosition={scrollPosition}
          onScroll={tableContainerRef}
          isScrollbarHidden={isScrollbarHidden}
        />
      )}
      {!!table.getRowModel().rows.length && tfoot && (
        <>
          {!!divider && (
            <div className="flex flex-col mx-6 mt-4 space-y-4 border-b border-dashed " />
          )}
          <DataTablePagination
            totalRecords={table.getFilteredRowModel().rows.length}
            table={table}
            tableName={tableName}
          />
        </>
      )}
    </div>
  );
}

export default DataTable;
