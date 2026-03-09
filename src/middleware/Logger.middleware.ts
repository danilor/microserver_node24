const Logger = function (req: any, res: any, next: any) {
    const format = 'en-US';
    const dated = new Date();
    const fullDate = ` ${dated.toLocaleDateString(format)} ${dated.toLocaleTimeString(format)} `;
    const url: string = req.url;
    const totalLength: number = 50;
    const symbol: string = "═";
    console.log('');
    console.log(`╔${symbol.repeat(2)}` + `${fullDate}` + (symbol).repeat(totalLength - fullDate.length) );
    console.log(`║ [${req.method}] ${url}`);
    console.log(`╚${symbol.repeat(2)}` + (symbol).repeat(totalLength));
    console.log('');
    next();
};

export default Logger;