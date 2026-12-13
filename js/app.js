"use strict";

document.addEventListener("DOMContentLoaded", function () {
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

      const price = document.createElement("strong");
      price.className = "product-price";
      price.textContent = product.price.toLocaleString("en-US") + " د.ع";

      const footer = document.createElement("div");
      footer.className = "product-footer";
      footer.appendChild(price);

      body.appendChild(title);
      body.appendChild(description);
      body.appendChild(footer);
      card.appendChild(visual);
      card.appendChild(body);
      productsGrid.appendChild(card);
    }
  }
});
