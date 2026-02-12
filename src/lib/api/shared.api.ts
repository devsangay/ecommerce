// import { Product } from "@/components/common/model/shared.model";
// import { createAsyncThunk } from "@reduxjs/toolkit";

// // Async thunk to fetch products from Supabase
// export const fetchProducts = createAsyncThunk(
//   'products/fetchProducts',
//   async (params: { category_slug?: string, tag_name?: string } = {}, { rejectWithValue }) => {
//     try {
//       // Call the Supabase RPC function
//       const { data, error } = await supabase
//         .rpc('get_products', {
//           category_slug: params?.category_slug || null,
//           tag_name: params?.tag_name || null,
//         });

//       if (error) throw error;

//       return data as Product[];
//     } catch (err: unknown) {
//       const message = err instanceof Error ? err.message : String(err);
//       return rejectWithValue(message);
//     }
//   }
// );

// export const fetchHeroProducts = createAsyncThunk(
//   'products/fetchHeroProducts',
//   async (params: { category_slug?: string, tag_name?: string } = {}, { rejectWithValue }) => {
//     try {
//       // Call the Supabase RPC function
//       const { data, error } = await supabase
//         .rpc('get_products', {
//           category_slug: params?.category_slug || null,
//           tag_name: params?.tag_name || null,
//         });

//       if (error) throw error;

//       return data as Product[];
//     } catch (err: unknown) {
//       const message = err instanceof Error ? err.message : String(err);
//       return rejectWithValue(message);
//     }
//   }
// );