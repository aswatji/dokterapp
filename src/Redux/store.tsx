import { configureStore } from "@reduxjs/toolkit";
import { default as counterReducer, default as reducer } from "./counterSlice";

export default configureStore({
  reducer: {
    counter: counterReducer,
  },
});

// import { configureStore } from "@reduxjs/toolkit";

// const initialState = {
//   loading: false,
//   name: "Prawito Hudoro",
//   address: "Ambesea",
// };

// interface Action {
//   type: string;
//   value?: unknown;
// }

// const reducer = (state = initialState, action: Action): typeof initialState => {
//   if (action.type === "SET_LOADING") {
//     return {
//       ...state,
//       loading: typeof action.value === "boolean" ? action.value : state.loading,
//     };
//   }
//   return state;
// };

export const store = configureStore({ reducer });

// // Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
// // Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
// export type AppDispatch = typeof store.dispatch;
