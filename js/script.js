function handleProductChange(product) {
  if (product == "macbook") {
    const macBase = parseFloat(
      document.getElementById("macbook-base").innerText,
    );

    const macQuantity = parseInt(
      document.getElementById("Macbook-count").value,
    );

    if (macQuantity >= 0) {
      const macTotalPrice = macBase * macQuantity;

      document.getElementById("macbook-total").innerText = macTotalPrice;
    } else {
      alert("Quantity is not valid");
    }
  }

  if (product == "iphone17") {
    const iphone17Base = parseFloat(
      document.getElementById("iphone17-base").innerText
    );

    const iphone17Quantity = parseInt(
      document.getElementById("iphone-17-count").value
    );
    if (iphone17Quantity >= 0) {
      const iphone17TotalPrice = iphone17Base * iphone17Quantity;

      document.getElementById("iphone17-total").innerHTML = iphone17TotalPrice;
    } else {
      alert("Quantity is not valid");
    }
  }

  if (product == "oneplus13") {
    const Oneplus13rBase = parseFloat(
      document.getElementById("onePlus13-base").innerText,
    );

    const Oneplus13rQuantity = parseInt(
      document.getElementById("Oneplus-13r-count").value
    );
    if (Oneplus13rQuantity >= 0) {
      const Oneplus13rTotalPrice = Oneplus13rBase * Oneplus13rQuantity;

      document.getElementById("Oneplus13r-total").innerText =
        Oneplus13rTotalPrice;
    }
     else {
      alert("Quantity is not valid");
    }
  }

  if (product == "samsungs24") {
    const Samsungs24Base = parseFloat(
      document.getElementById("Samsungs24-base").innerText,
    );

    const Samsungs24Quantity = parseInt(
      document.getElementById("Samsung-s24-count").value
    );
    if (Samsungs24Quantity >= 0) {
      const Samsungs24TotalPrice = Samsungs24Base * Samsungs24Quantity;

      document.getElementById("s24ultra-total").innerHTML =
        Samsungs24TotalPrice;
    }
     else {
      alert("Quantity is not valid");
    }
  }

  totalCalculation();

}

function RemoveCartOption(product){
    if(product == "macbook"){
        document.getElementById("macbook-total").innerHTML=0;

        document.getElementById("Macbook-count").value=0;
    }


    if(product == "iphone17"){
        document.getElementById("iphone17-total").innerHTML=0;

        document.getElementById("iphone-17-count").value=0;
    }
 

    if(product == "oneplus13"){
        document.getElementById("Oneplus13r-total").innerHTML=0;

        document.getElementById("Oneplus-13r-count").value=0;
    }


    if(product == "samsungs24"){
        document.getElementById("s24ultra-total").innerHTML=0;

        document.getElementById("Samsung-s24-count").value=0;
    }

    

    totalCalculation();
}

function totalCalculation(){
    const macbook=parseFloat( document.getElementById("macbook-total").innerText);

    const iphone17=parseFloat (document.getElementById("iphone17-total").innerText);

    const oneplus13r=parseFloat (document.getElementById("Oneplus13r-total").innerText);

    const s24ultra=parseFloat (document.getElementById("s24ultra-total").innerText);


    const subtotal = macbook + iphone17 + oneplus13r + s24ultra;

    const Tax = (subtotal * 5)/100;

    const Total = subtotal + Tax;

    document.getElementById("sub-total").innerText= subtotal;

    document.getElementById("tax-amount").innerHTML= Tax;

    document.getElementById("total-amount").innerHTML= Total;
}
