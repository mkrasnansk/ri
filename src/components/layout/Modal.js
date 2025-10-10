"use client";

import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { useDispatch, useSelector } from "react-redux";
import { useMediaQuery } from "usehooks-ts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "./Dialog";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerTitle,
} from "./Drawer";
import { handleOpenModal } from "@/store/features/modal/modalSlice";
import { Fragment } from "react";
import { Toaster } from "react-hot-toast";

export function Modal({ open, set, children, cb = () => null }) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const modalTemplate = useSelector((state) => state.modalState.template);
  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={set}>
        <DialogContent className="bg-white top-[150px]">
          <VisuallyHidden>
            <DialogTitle />
            <DialogDescription />
          </VisuallyHidden>
          {!!modalTemplate ? modalTemplate() : children}
        </DialogContent>
      </Dialog>
    );
  }
  return (
    <Drawer open={open} onOpenChange={set}>
      <DrawerContent className="bg-white ">
        <VisuallyHidden>
          <DrawerTitle />
          <DrawerDescription />
        </VisuallyHidden>
        {!!modalTemplate ? modalTemplate() : children}
      </DrawerContent>
    </Drawer>
  );
}

export const ModalWraper = ({ children }) => {
  const modalOpen = useSelector((state) => state.modalState.open);
  // const notificationOpen = useSelector((state) => state.notificationState.open);
  const dispatch = useDispatch();
  const handleModal = (isOpen) => {
    if (modalOpen !== isOpen) {
      dispatch(handleOpenModal(isOpen));
    }
  };
  // Set default open to false if not already set
  const defaultOpen = false;
  const isOpen = typeof modalOpen === "boolean" ? modalOpen : defaultOpen;

  return (
    <Fragment>
      <Toaster
        position="top-left"
        toastOptions={{
          duration: 5000,
          className: "",
          style: {
            backgroundColor: "#f4f5f2",
            padding: 0,
            margin: 0,
          },
        }}
      />
      <Modal open={modalOpen} set={handleModal} />
      {children}
    </Fragment>
  );
};
