import { setLoading1 } from "@/src/Redux/counterSlice";
import type { RootState } from "@/src/Redux/store";
import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Loading } from "../component";

export const useLoading = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state: RootState) => state.loading);

  const setLoading = useCallback(
    (action: boolean) => {
      dispatch(setLoading1(action));
      if (setLoading1(true)) {
        return <Loading />;
      } else return setLoading;
    },
    [dispatch]
  );
  return { loading, setLoading };
};
