import CurrencyName from "./CurrencyName";
export default function Item(prop) {
    return (
        <>
            <CurrencyName money={prop.country.currencies} />
        </>
    )
}