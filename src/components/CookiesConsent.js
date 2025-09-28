"use client";

import { useEffect, useState } from "react";
import { FaCookieBite } from "react-icons/fa";
import TooltipUi from "./TooltipUi";
import Link from "next/link";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setCollapsed(true); // ukáž len koláčik
    }
  }, []);

  const accept = () => {
    localStorage.setItem("cookie-consent", "accepted");
    setVisible(false);
    setCollapsed(false);
  };

  const reject = () => {
    localStorage.setItem("cookie-consent", "rejected");
    setVisible(false);
    setCollapsed(false);
  };

  if (visible) {
    return (
      <div className="fixed bottom-0 left-0 w-full bg-white shadow-lg p-4 flex flex-col items-center gap-3 z-50">
        <p className="text-sm/tight text-center max-w-lg mil-up">
          Tento web používa cookies na zlepšenie tvojho používateľského zážitku.
          Môžeš ich prijať alebo odmietnuť. Aktuálne neukladáme žiadne
          analytické ani marketingové cookies.
        </p>
        <div className="mil-footer-navigation ">
          <nav>
            <ul>
              <li key={`footer-menu-item-1`} className="bg-gray-500 ">
                <Link onClick={accept} href="/" className="px-4 py-2  ">
                  Prijať
                </Link>
              </li>
              <li key={`footer-menu-item-2`} className="bg-gray-500 ">
                <Link onClick={reject} href="/" className="px-4 py-2  ">
                  Odmietnuť
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    );
  }

  if (collapsed) {
    return (
      <TooltipUi
        message={"Používame cookies. Klikni pre viac info."}
        position="top"
      >
        <button
          onClick={() => setVisible(true)}
          className="fixed bottom-4 right-1 -translate-x-1/2 bg-white shadow-md rounded-full p-3 z-50"
        >
          <FaCookieBite className="text-2xl text-yellow-600" />
        </button>
      </TooltipUi>
    );
  }

  return null;
}
