function tentukanPredikat(IPK   ) {
    if (IPK >= 3.5) return 'cumlaude';
    if (IPK >= 3.0) return 'sangat memuaskan';
    return 'memuaskan'; 
}

console.log(tentukanPredikat(3.82));
console.log(tentukanPredikat(2.95));