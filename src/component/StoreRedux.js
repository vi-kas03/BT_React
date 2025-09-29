import { createStore } from "redux";
import ReduceRedex, { initialstate } from "./ReduceRedux"; // ✅ default + named
export const store = createStore(ReduceRedex, initialstate);
