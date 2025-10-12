"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/hooks/use-media-query";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";

interface BaseProps {
  children: React.ReactNode;
}

interface RootKeerthiProps extends BaseProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

interface KeerthiProps extends BaseProps {
  className?: string;
  asChild?: true;
}

const KeerthiContext = React.createContext<{ isDesktop: boolean }>({
  isDesktop: false,
});

const useKeerthiContext = () => {
  const context = React.useContext(KeerthiContext);
  if (!context) {
    throw new Error(
      "Keerthi components cannot be rendered outside the Keerthi Context",
    );
  }
  return context;
};

const Keerthi = ({ children, ...props }: RootKeerthiProps) => {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const Keerthi = isDesktop ? Dialog : Drawer;

  return (
    <KeerthiContext.Provider value={{ isDesktop }}>
      <Keerthi {...props} {...(!isDesktop && { autoFocus: true })}>
        {children}
      </Keerthi>
    </KeerthiContext.Provider>
  );
};

const KeerthiTrigger = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiTrigger = isDesktop ? DialogTrigger : DrawerTrigger;

  return (
    <KeerthiTrigger className={className} {...props}>
      {children}
    </KeerthiTrigger>
  );
};

const KeerthiClose = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiClose = isDesktop ? DialogClose : DrawerClose;

  return (
    <KeerthiClose className={className} {...props}>
      {children}
    </KeerthiClose>
  );
};

const KeerthiContent = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiContent = isDesktop ? DialogContent : DrawerContent;

  return (
    <KeerthiContent className={className} {...props}>
      {children}
    </KeerthiContent>
  );
};

const KeerthiDescription = ({
  className,
  children,
  ...props
}: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiDescription = isDesktop ? DialogDescription : DrawerDescription;

  return (
    <KeerthiDescription className={className} {...props}>
      {children}
    </KeerthiDescription>
  );
};

const KeerthiHeader = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiHeader = isDesktop ? DialogHeader : DrawerHeader;

  return (
    <KeerthiHeader className={className} {...props}>
      {children}
    </KeerthiHeader>
  );
};

const KeerthiTitle = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiTitle = isDesktop ? DialogTitle : DrawerTitle;

  return (
    <KeerthiTitle className={className} {...props}>
      {children}
    </KeerthiTitle>
  );
};

const KeerthiBody = ({ className, children, ...props }: KeerthiProps) => {
  return (
    <div className={cn("px-4 md:px-0", className)} {...props}>
      {children}
    </div>
  );
};

const KeerthiFooter = ({ className, children, ...props }: KeerthiProps) => {
  const { isDesktop } = useKeerthiContext();
  const KeerthiFooter = isDesktop ? DialogFooter : DrawerFooter;

  return (
    <KeerthiFooter className={className} {...props}>
      {children}
    </KeerthiFooter>
  );
};

export {
  Keerthi,
  KeerthiTrigger,
  KeerthiClose,
  KeerthiContent,
  KeerthiDescription,
  KeerthiHeader,
  KeerthiTitle,
  KeerthiBody,
  KeerthiFooter,
};
