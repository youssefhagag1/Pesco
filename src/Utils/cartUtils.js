// src/utils/cartUtils.js

// ✅ حساب Subtotal
export const getSubTotal = (products) => {
  return products.reduce((sum, product) => {
    return sum + product.price * product.amount;
  }, 0);
};

// ✅ حساب Taxes
export const getTaxes = (products) => {
  return (getSubTotal(products) * (14 / 100)).toFixed(2);
};

// ✅ Haversine formula لحساب المسافة
export function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // نصف قطر الأرض بالكيلومتر
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

// ✅ موقع الشركة (ثابت)
const COMPANY_LAT = 31.2476;
const COMPANY_LON = 29.9676;

// ✅ حساب تكلفة الشحن
export const getShipping = async () => {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve(0); // fallback لو الـ geolocation مش شغال
    } else {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const distance = calculateDistance(
            COMPANY_LAT,
            COMPANY_LON,
            latitude,
            longitude
          );
          const shippingCost = (distance * 2).toFixed(2);
          resolve(shippingCost);
        },
        (err) => {
          console.error("Error getting location:", err);
          resolve(0);
        }
      );
    }
  });
};
