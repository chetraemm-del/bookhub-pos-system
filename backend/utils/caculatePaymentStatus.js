function calculatePaymentStatus(totalCost, paidAmount) {
    if (paidAmount >= totalCost) {
         return "paid"
    } else if (paidAmount === 0) {
        return "due"
    } else {
        return "partial"
    }

}
module.exports = calculatePaymentStatus