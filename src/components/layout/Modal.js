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
// import { Notification } from "../Notification";
import { Fragment } from "react";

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
  return (
    <Fragment>
      {/* <Notification open={notificationOpen} /> */}
      <Modal open={modalOpen} set={handleModal} />
      {children}
    </Fragment>
  );
};
