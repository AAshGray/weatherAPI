export default function CurrencyName(prop) {

    const values = Object.values(prop.money);
    const currencies = values.map(data => {
        return <p key={data.name}>{data.name} ({data.symbol})</p>
    })

    return (
        <div className="currency-container">
            <h3>Currencies: </h3>
            {currencies}
        </div>
    )
}