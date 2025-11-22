import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { itemsAction } from "../store/itemSlice";
import { fetchStatusAction } from "../store/fetchStatus";

const FetchItems = () => {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  const dispatch = useDispatch();

  useEffect(() => {
    if (fetchStatus.fetchDone) return;

    const controller = new AbortController();
    const signal = controller.signal;

    dispatch(fetchStatusAction.markFetchingStarted());

    fetch("http://localhost:9000/items", { signal })
      .then((res) => res.json())
      .then(({ items }) => {
        const flatItems = items.flat(); // flatten nested array
        //console.log("Fetched items:", flatItems);
        dispatch(fetchStatusAction.markFetchDone());
        dispatch(fetchStatusAction.markFetchingFinished());
        dispatch(itemsAction.addInitialItems(flatItems));
      })

      .catch((err) => {
        if (err.name === "AbortError") {
          // Silent catch — expected in dev mode
          //console.log("Fetch aborted.");
        } else {
          //console.error("Fetch failed:", err);
          dispatch(fetchStatusAction.markFetchingFinished());
        }
      });

    return () => {
      controller.abort();
    };
  }, [fetchStatus]);

  return <></>;
};

export default FetchItems;
