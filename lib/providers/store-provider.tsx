'use client'

import { useState } from "react";
import { Provider } from "react-redux";

import { AppStore, makeStore } from "../store";
import { ContextProviderProps } from "../types";

export default function StoreProvider({ children }: ContextProviderProps) {
    const [store] = useState<AppStore>(makeStore);

    return (
        <Provider store={store}>
            {children}
        </Provider>
    )
}