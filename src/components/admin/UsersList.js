"use client";
import React, { useEffect, useState } from "react";
import { ScrollAnimation } from "../common/ScrollAnimation";
import { getUsersList } from "@/actions/db/get/getUsersList";
import { ScrollWraper } from "../sections/ScrollWraper";
import DataTable, { Datatable } from "../table/Datatable";
import dayjs from "dayjs";
import Header from "../layout/Header";
import PageBanner from "../PageBanner";
import PageBannerTwo from "../PageBannerTwo";

const getRole = (role) => {
  switch (role) {
    case 34:
      return "Administrátor";
    default:
      return "Užívateľ";
  }
};

export const UsersList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    ScrollAnimation();
  }, []);

  useEffect(() => {
    getUsersList().then((res) => {
      setUsers(res);
    });
  }, []);

  const columns = [
    { accessorKey: "email", header: "Email" },
    { accessorKey: "fullname", header: "Meno" },
    {
      accessorKey: "created_at",
      header: "Vytvorené",
      cell: ({ row }) => dayjs(row.original.created_at).format("DD.MM.YYYY"),
    },
    {
      accessorKey: "role",
      header: "Rola",
      // cell: ({ row }) => getRole(row.original.role) || "Užívateľ",
    },
  ];

  return (
    <ScrollWraper>
      <div className="m-2  mb-10 w-full  ">
        <div className="container">
          <div className="mil-banner-content">
            <div className="">
              <span
                className="mil-suptitle mil-upper mil-light mil-up mil-mb-30"
                dangerouslySetInnerHTML={{ __html: "Zoznam užívateľov" }}
              />
            </div>
          </div>
        </div>
        <DataTable
          data={users.map((user) => ({ ...user, role: getRole(user.role) }))}
          columns={columns}
        />
      </div>
    </ScrollWraper>
  );
};
