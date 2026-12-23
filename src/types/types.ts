import { supabase } from "@/lib/supabase/supabase";
import { QueryData } from "@supabase/supabase-js";
import * as z from "zod";

// type of product
const productsQuery = supabase
  .from("products")
  .select("*, categories (*), product_images (*), product_variants (*)")
  .eq("id", 1);
export type ProductWithRelations = QueryData<typeof productsQuery>[number];

// type of product variant
const productWithVariantsQuery = supabase
  .from("products")
  .select(`*, product_variants (*), product_images(*)`)
  .eq("id", 1)
  .single();
export type ProductWithVariants = QueryData<typeof productWithVariantsQuery>;

// type of category
const categoryQuery = supabase
  .from("categories")
  .select("*")
  .eq("id", 1)
  .single();
export type Category = QueryData<typeof categoryQuery>;
// type of category
const userQuery = supabase.from("users").select("*").range(0, 0).single();
export type Users = QueryData<typeof userQuery>;

// get all products
export type ProductFilters = {
  category?: string[];
  color?: string[];
  status?: string[];
  discount?: boolean;
  minPrice?: number;
  maxPrice?: number;
};

// export type ProductType = {
//   id: string | number;
//   name: string;
//   shortDescription: string;
//   description: string;
//   price: number;
//   sizes: string[];
//   colors: string[];
//   images: Record<string, string>;
// };

export type CartItemType = ProductWithVariants & {
  quantity: number;
  selectedSize: string;
  selectedColor: string;
};

export const shippingFormSchema = z.object({
  name: z.string().min(1, "نام الزامی است!"),
  email: z.email("ایمیل نامعتبر است!").min(1, "ایمیل الزامی است!"),
  phone: z
    .string()
    .min(7, "شماره تلفن باید بین ۷ تا ۱۰ رقم باشد!")
    .max(10, "شماره تلفن باید بین ۷ تا ۱۰ رقم باشد!")
    .regex(/^\d+$/, "شماره تلفن باید فقط شامل اعداد باشد!"),
  address: z.string().min(1, "آدرس الزامی است!"),
});

export type ShippingFormInputs = z.infer<typeof shippingFormSchema>;

export const paymentFormSchema = z.object({
  cartHolder: z.string().min(1, "کارت الزامی است!"),
  cartNumber: z
    .string()
    .min(16, "شماره کارت الزامی است!")
    .max(16, "شماره کارت الزامی است!"),
  expirationDate: z
    .string()
    .regex(
      /^(0[1-9]|1[0-2])\/\d{2}$/,
      "تاریخ انقضا باید به فرمت ماه/سال (MM/YY) باشد!",
    ),
  cvv: z.string().min(3, "cvv الزامی است").max(3, "cvv الزامی است"),
});

export type PaymentFormInputs = z.infer<typeof paymentFormSchema>;

export type CartStoreStateType = {
  cart: CartItemType[];
  hasHydrated: boolean;
};

export type CartStoreActionsType = {
  addToCart: (product: CartItemType) => void;
  removeFromCart: (product: CartItemType) => void;
  clearCart: () => void;
};
