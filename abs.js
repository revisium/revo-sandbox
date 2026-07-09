function abs(n) {
  return Math.abs(Number(n));
}

module.exports = { abs };

if (require.main === module) {
  const [n] = process.argv.slice(2);
  console.log(abs(n));
}
