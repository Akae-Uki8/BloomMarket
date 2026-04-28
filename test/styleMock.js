const styles = new Proxy(
  {},
  {
    get: (_, property) => String(property),
  }
);

module.exports = styles;
module.exports.default = styles;
