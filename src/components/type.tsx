import type { ReactNode } from "react";
import type { CSSProperties } from "styled-components";
import type store from "../reducer/store";
import type { BorderProps, PositionProps } from "styled-system";



export type StackWrapperProps = {
  spacing?: number | string;
  childrenMarginTop?: number | string;
  childrenMarginBottom?: number | string;
  childrenMarginRight?: number | string;
  childrenMarginLeft?: number | string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  direction?: "row" | "column" | "column-reverse" | "row-reverse";
}

export type StackProps = {
  flex?: string;
  align?: CSSProperties["alignItems"];
  justify?: CSSProperties["justifyContent"];
  spacing?: number | string;
  flexWrap?: string;
  bg?: string; 
  px?: string; 
  mt?: string; 
  borderRadius?: string; 
  border?: string; 
  width?: string;
  height?: string[] | string;
  borderColor?: string[] | string;
  direction?: "row" | "column" | "column-reverse" | "row-reverse";
  children: ReactNode;
} & React.HTMLAttributes<HTMLDivElement>;


export type ButtonProps = {
  variant?: "contained" | "outlined" | "text" | "disabled";
  size?: "sm" | "md" | "lg" | "xl" | ("sm" | "md" | "lg" | "xl")[];
  rightIcon?: ReactNode;
  leftIcon?: ReactNode;
  children?: ReactNode;
  isLoading?: boolean;
  disabled?: boolean;
  iconColor?: string;
  bg?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;


export type SkeletonVariant = "circle" | "rect";

export type SkeletonProps = {
  variant?: SkeletonVariant;
  backgroundColor?: string;
  width?: string;
  height?: string;
  style?: CSSProperties;

};

export type ButtonStyleProps = {
  isFullwidth?: boolean;
  iconColor?: string;
};

export type BoxProps = {
    height?: string[] | string;
    width?: string;
    position?: string;
    bottom?: string;
    maxHeight?: string;
    bg?: string | string[];
    borderRadius?: string;
    border?: string;
    borderColor?: string;
    mb?: string;
    px?: string;
    py?: string;
    overflow?: string;
    maxWidth?: string;
    transform?: string;
    display?: string;     
    justifyContent?: string;     
    alignItems?: string;     
    gridTemplateColumns?:string;
    gap?:string;
    mt?: string[] | string;

}

export type ContainerProps = {
    size?: string;
    ml?: string;
    mr?: string;
    mt?: string[] | string;
    pb?: string;
    px?: string;
    mb?: string;
    width?: string;
    position?:string;
    background?: string;
    zIndex?: CSSProperties["zIndex"];
}

export type InputWrapperProps = {
    border?: string; 
    borderColor?: string; 
    pl?: string;
    value?: string; 
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export type LayoutProps ={
    children?: ReactNode;
    maxWidth?: string;
    overflowX?: string;
}

export type RootState = ReturnType<typeof store.getState>

export type AppDispatch = typeof store.dispatch;

export type CardProps = LayoutProps & BorderProps & PositionProps;


export type CardSummary = Pick<
  Card,
  "id" | "localId" | "name" | "image"
>;

export type PhotosResponse = CardSummary[];

export type CardDetailsResponse = {
  hp?: number;
};


export type PhotoSectionProps = {
  row: Card[];
  index?: number;
};

//results è l'array delle fotografie.
//total è il numero totale di fotografie trovate.
//total_pages è il numero totale di pagine disponibili.
export type SearchPhotosResponse = {
  results: Card[];
};


export type PhotosState = {
  loading: boolean;
  error: {
    status: boolean;
    message: string;
  };
   photos: Card[];
  query: PhotosQuery;
  pagination: PhotoPagination;
};

//query:
export type PhotosQuery = {
  path: string;
  itemPerPage: number | null;
  type: string;
  query: string;
};

export type PhotoPagination = {
    currentPage: number;
    totalPage: number | null;
    hasNextPage: boolean;
    hasPrevPage: boolean;
}


//cart
export type CartState = {
  cart: Card[];
  total: number;
  payed: boolean;
};

export type Action = {
  type: string ;
  payload?: Card;
};



//card
export type Card = {
  id: string;
  localId: string;
  name: string;
  image?: string;
  hp?: number;
  price:number;
}