const Counter = require("../models/counter.model");

exports.generateCode = async () => {
  const result = await Counter.findByIdAndUpdate(
    { _id: "product_code" },
    { $inc: { sequcene_value: 1 } },
    { new: true, upsert: true },
  );
  const productCode = String(result.sequcene_value).padStart(6, "0");
  return productCode;
};

exports.generateInvoiceNumber = async () => {
  const result = await Counter.findByIdAndUpdate(
    { _id: "invoice_number" },
    { $inc: { sequcene_value: 1 } },
    { new: true, upsert: true },
  );
  const invoiceNumber = String(result.sequcene_value).padStart(6, "0");
  return invoiceNumber;
};

exports.generateBorrowNumber = async () => {
  const result = await Counter.findByIdAndUpdate(
    {
      _id: "borrow_Number",
    },
    {
      $inc: { sequcene_value: 1 },
    },
    {
      new: true,
      upsert: true,
    },
  );
  const borrowNumber = String(result.sequcene_value).padStart(6 , '0')
  return borrowNumber
};
