import { estimateFoundationWithExtras } from "@/libs/utils";
import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

export const EstimatePlate = ({ c, r }) => {
  const local = useSelector((state) => state.localPlans);
  const active = useSelector((state) => state.localPlans.active);
  const [estimate, setEstimate] = useState();

  const [rows, setRows] = useState(
    !!active
      ? active.height_m
      : !!local.activeIndex || local.activeIndex === 0
      ? local.plans[local.activeIndex].rows
      : r
  );

  const [cols, setCols] = useState(
    !!active
      ? active.width_m
      : !!local.activeIndex || local.activeIndex === 0
      ? local.plans[local.activeIndex].cols
      : c
  );
  useEffect(() => {
    console.log("eff", active);
    setRows(
      !!active
        ? active.height_m
        : !!local.activeIndex || local.activeIndex === 0
        ? local.plans[local.activeIndex].rows
        : r
    );
    setCols(
      !!active
        ? active.width_m
        : !!local.activeIndex || local.activeIndex === 0
        ? local.plans[local.activeIndex].cols
        : c
    );
  }, [local]);
  useEffect(() => {
    setEstimate(
      estimateFoundationWithExtras({
        dlzka: rows,
        sirka: cols,
        radyDT: 1,
        pristupnost: "easy",
        rezerva: 0.1,
      })
    );
  }, [rows, cols]);

  if (!estimate) return;
  return (
    <div className=" flex justify-center w-full mil-mb-90 ">
      <div className="flex flex-col gap-4">
        <div className="mil-center ">
          <span className="mil-suptitle mil-upper mil-up mil-mb-30">
            Orientačná cenová ponuka za základovú dosku
          </span>
        </div>
        <div className="mil-card mil-shadow-md mil-bg-white p-6 rounded-lg  w-full max-w-md">
          <div className="mil-bg-gray-50 mil-p-4 mil-rounded-lg mil-mb-4">
            <div className="flex justify-between mil-mb-2">
              <span>Rozmery (D x Š):</span>
              <span>
                {estimate.input.dlzka} x {estimate.input.sirka}
              </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Plocha:</span>
              <span>{estimate.plocha}</span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Cena za dosku:</span>
              <span>{estimate.breakdown.cenaDoska} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Cena za DT:</span>
              <span>{estimate.breakdown.cenaDT} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Cena za Hydroizoláciu:</span>
              <span>{estimate.breakdown.cenaIzolacia} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Cena za Kanalizáciu:</span>
              <span>{estimate.breakdown.cenaKanalizacia} </span>
            </div>
            <div className="flex font-semibold  mil-upper justify-between mb-2">
              <span>Medzisúčet:</span>
              <span>{estimate.breakdown.medzisucet} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <div className="flex items-center gap-1">
                <span>Prístup na pozemok: </span>{" "}
                <span className="text-xs mil-upper ">
                  {estimate.input.pristupnost}
                </span>
              </div>
              <span>{estimate.breakdown.pristupCena} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <div className="flex items-center gap-1">
                <span>Rezerva: </span>{" "}
                <span className="text-xs mil-upper ">
                  {estimate.breakdown.rezervaPercent}
                </span>
              </div>
              <span>{estimate.breakdown.rezervaCena} </span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Práca:</span>
              <span>Zahrnutá v cene</span>
            </div>
            <div className="flex justify-between mil-mb-2">
              <span>Doprava:</span>
              <span>Zahrnutá v cene</span>
            </div>
            <div className="flex  mil-upper font-semibold justify-between mil-mt-4 mil-font-bold">
              <span>Celková cena:</span>
              <span>{estimate.breakdown.total}</span>
            </div>
          </div>
          <p className="text-xs text-gray-500 text-center mt-2">
            * Uvedené ceny sú orientačné a môžu sa líšiť v závislosti od
            konkrétnych podmienok a požiadaviek.
          </p>
        </div>
        <div className="mil-divider-lg"></div>
      </div>
    </div>
  );
};
