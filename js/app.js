"use strict";

document.addEventListener("DOMContentLoaded", function () {
  // Mobile navigation
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.className.indexOf("is-open") === -1;
      if (isOpen) {
        mainNav.className = "main-nav is-open";
      } else {
        mainNav.className = "main-nav";
      }
      menuToggle.setAttribute("aria-expanded", isOpen);
    });

    const navLinks = mainNav.getElementsByTagName("a");
    for (let i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", function () {
        mainNav.className = "main-nav";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  // Prefill the contact form when a customer chooses a product.
  const pageParams = new URLSearchParams(window.location.search);
  const requestedProduct = pageParams.get("product");
  const deviceTypeInput = document.getElementById("deviceType");
  const messageInput = document.getElementById("message");
  const serviceTypeSelect = document.getElementById("serviceType");

  if (requestedProduct && deviceTypeInput && messageInput && serviceTypeSelect) {
    deviceTypeInput.value = requestedProduct;
    messageInput.value = "أرغب بطلب المنتج: " + requestedProduct;
    serviceTypeSelect.value = "طلب منتج";
  }

  // Show the location field only for on-site maintenance.
  const serviceType = document.getElementById("serviceType");
  const locationGroup = document.getElementById("locationGroup");
  const serviceLocation = document.getElementById("serviceLocation");

  if (serviceType && locationGroup && serviceLocation) {
    serviceType.addEventListener("change", function () {
      if (serviceType.value === "صيانة موقعية") {
        locationGroup.hidden = false;
        serviceLocation.required = true;
      } else {
        locationGroup.hidden = true;
        serviceLocation.required = false;
        serviceLocation.value = "";
      }
    });
  }

  // Display the products using an array, a loop and DOM elements.
  const productsGrid = document.getElementById("productsGrid");
  const resultsInfo = document.getElementById("resultsInfo");

  if (productsGrid) {
    if (resultsInfo) {
      resultsInfo.textContent = "عدد المنتجات: " + PRODUCTS_DATA.length;
    }

    for (let i = 0; i < PRODUCTS_DATA.length; i++) {
      const product = PRODUCTS_DATA[i];

      const card = document.createElement("article");
      card.className = "product-card";

      const visual = document.createElement("div");
      visual.className = "product-visual";
      if (product.category === "أجهزة") {
        visual.className = "product-visual cat-devices";
      } else {
        visual.className = "product-visual cat-accessories";
      }

      const category = document.createElement("span");
      category.className = "category-tag";
      category.textContent = product.category;

      const icon = document.createElement("span");
      icon.textContent = product.icon;
      icon.setAttribute("aria-hidden", "true");

      const brand = document.createElement("span");
      brand.className = "brand-tag";
      brand.textContent = product.brand;

      visual.appendChild(category);
      visual.appendChild(icon);
      visual.appendChild(brand);

      const body = document.createElement("div");
      body.className = "product-body";

      const title = document.createElement("h3");
      title.className = "product-title";
      title.textContent = product.name;

      const description = document.createElement("p");
      description.className = "product-desc";
      description.textContent = product.description;

      const priceArea = document.createElement("div");
      priceArea.className = "product-price-area";

      if (product.oldPrice) {
        const oldPrice = document.createElement("del");
        oldPrice.className = "product-old-price";
        oldPrice.textContent = product.oldPrice.toLocaleString("en-US") + " د.ع";
        priceArea.appendChild(oldPrice);
      }

      const price = document.createElement("strong");
      price.className = "product-price";
      price.textContent = product.price.toLocaleString("en-US") + " د.ع";
      priceArea.appendChild(price);

      const orderLink = document.createElement("a");
      orderLink.className = "button button-primary product-order-button";
      orderLink.textContent = "طلب المنتج";
      orderLink.href = "contact.html?product=" + encodeURIComponent(product.name) + "&price=" + encodeURIComponent(product.price);

      const footer = document.createElement("div");
      footer.className = "product-footer";
      footer.appendChild(priceArea);
      footer.appendChild(orderLink);

      body.appendChild(title);
      body.appendChild(description);
      body.appendChild(footer);
      card.appendChild(visual);
      card.appendChild(body);
      productsGrid.appendChild(card);
    }
  }
});
