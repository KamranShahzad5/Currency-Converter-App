const amount = document.querySelector('.Amount');
const converted = document.querySelector('.Con-Amount');
const elemet3 = document.querySelector('.from-currency');
const elemet4 = document.querySelector('.to-currency');
const resultBox = document.querySelector('.result');

const countries = [
  { code: "USD", name: "United States Dollar" },
  { code: "PKR", name: "Pakistani Rupee" },
  { code: "EUR", name: "Euro" },
  { code: "GBP", name: "British Pound Sterling" },
  { code: "AUD", name: "Australian Dollar" },
  { code: "CAD", name: "Canadian Dollar" },
  { code: "JPY", name: "Japanese Yen" },
  { code: "CNY", name: "Chinese Yuan" },
  { code: "AED", name: "UAE Dirham" },
  { code: "SAR", name: "Saudi Riyal" },
  { code: "INR", name: "Indian Rupee" },
  { code: "NZD", name: "New Zealand Dollar" },
  { code: "CHF", name: "Swiss Franc" },
  { code: "SGD", name: "Singapore Dollar" },
  { code: "MYR", name: "Malaysian Ringgit" },
  { code: "KRW", name: "South Korean Won" },
  { code: "THB", name: "Thai Baht" },
  { code: "MXN", name: "Mexican Peso" },
  { code: "BRL", name: "Brazilian Real" },
  { code: "ZAR", name: "South African Rand" },
  { code: "TRY", name: "Turkish Lira" },
  { code: "RUB", name: "Russian Ruble" },
  { code: "NOK", name: "Norwegian Krone" },
  { code: "SEK", name: "Swedish Krona" },
  { code: "DKK", name: "Danish Krone" },
  { code: "PLN", name: "Polish Zloty" },
  { code: "HUF", name: "Hungarian Forint" },
  { code: "CZK", name: "Czech Koruna" },
  { code: "ILS", name: "Israeli Shekel" },
  { code: "EGP", name: "Egyptian Pound" },
  { code: "NGN", name: "Nigerian Naira" },
  { code: "KWD", name: "Kuwaiti Dinar" },
  { code: "QAR", name: "Qatari Riyal" },
  { code: "OMR", name: "Omani Rial" },
  { code: "BHD", name: "Bahraini Dinar" },
  { code: "LKR", name: "Sri Lankan Rupee" },
  { code: "BDT", name: "Bangladeshi Taka" },
  { code: "VND", name: "Vietnamese Dong" },
  { code: "IDR", name: "Indonesian Rupiah" },
  { code: "PHP", name: "Philippine Peso" },
  { code: "TWD", name: "New Taiwan Dollar" },
  { code: "HKD", name: "Hong Kong Dollar" },
  { code: "CLP", name: "Chilean Peso" },
  { code: "COP", name: "Colombian Peso" },
  { code: "ARS", name: "Argentine Peso" },
  { code: "PEN", name: "Peruvian Sol" },
  { code: "UAH", name: "Ukrainian Hryvnia" },
  { code: "RON", name: "Romanian Leu" },
  { code: "MAD", name: "Moroccan Dirham" },
  { code: "DZD", name: "Algerian Dinar" }
];

// Populate select boxes
countries.forEach(country => {
  const option1 = document.createElement('option');
  const option2 = document.createElement('option');
  option1.value = option2.value = country.code;
  option1.textContent = option2.textContent = `${country.code} (${country.name})`;
  elemet3.appendChild(option1);
  elemet4.appendChild(option2);
});

// ✅ set defaults AFTER populating
elemet3.value = "EUR";
elemet4.value = "PKR";

// Function to get exchange rate
const exchangeRate = async () => {
  const amount2 = parseFloat(amount.value) || 1;
  const fromcurrency = elemet3.value;
  const tocurrency = elemet4.value;

  try {
    const response = await fetch(`https://v6.exchangerate-api.com/v6/fad0870fa1aa5be5c020fd47/pair/${fromcurrency}/${tocurrency}`);
    const data = await response.json();

    if (data.result === "success") {
      const conversionRate = data.conversion_rate; // ✅ correct
      const conversionAmount = amount2 * conversionRate;

      converted.value = conversionAmount.toFixed(2);
      resultBox.textContent = `${amount2} ${fromcurrency} = ${conversionAmount.toFixed(2)} ${tocurrency}`;
    } else {
      resultBox.textContent = "Error fetching rate!";
    }
  } catch (err) {
    console.error("Error fetching exchange rate:", err);
    resultBox.textContent = "API error!";
  }
};


// Trigger conversion on input/change
amount.addEventListener('input', exchangeRate);
elemet3.addEventListener('change', exchangeRate);
elemet4.addEventListener('change', exchangeRate);

// ✅ Run once when page loads
exchangeRate();


