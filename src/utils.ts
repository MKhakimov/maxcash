export function priceFormat(x:number, locale:string = 'en-US', currency:string = 'USD') {
    return new Intl.NumberFormat(locale,
        {
            style: 'currency',
            currency: currency
        }
    ).format(x);
}

export function fontScaler(scale: number, start:number, end:number):number[] {
    const res:number[] = [];
    for(let i = start; i <= end; i++) {
        res.push(Number(Math.pow(scale, i).toFixed(3)));
    }

    return res;
}