import { useState, useEffect } from "react"

export default function useCurrency(currency) {
    const [data, setData] = useState({})
    useEffect(() => {
        if (!currency) return;
        fetch(`https://latest.currency-api.pages.dev/v1/currencies/${currency}.json`)
            .then((res) => res.json())
            .then((res) => { setData(res[currency] || {}) })

    }, [currency])


    return data

}