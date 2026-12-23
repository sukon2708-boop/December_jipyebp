/* =========================================
   JIPYEBP SALES DASHBOARD
========================================= */


/* =========================================
   STORAGE
========================================= */

const STORAGE_KEY = "jipyebp_sales_realtime_v4";


/* =========================================
   DEFAULT DATA
   ข้อมูลจริง 40 ออเดอร์
========================================= */

const defaultOrders = [

    {
        id: 1,
        date: "2026-12-01",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 2,
        date: "2026-12-02",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 3,
        date: "2026-12-02",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 4,
        date: "2026-12-02",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 5,
        date: "2026-12-03",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 6,
        date: "2026-12-03",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 7,
        date: "2026-12-03",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 8,
        date: "2026-12-03",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 9,
        date: "2026-12-04",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 10,
        date: "2026-12-04",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 11,
        date: "2026-12-05",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 12,
        date: "2026-12-05",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 13,
        date: "2026-12-08",
        item: "วันเกิดเป่าได้",
        price: 79,
        extra: 0,
        clip: 0
    },

    {
        id: 14,
        date: "2026-12-08",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 15,
        date: "2026-12-08",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 16,
        date: "2026-12-08",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 17,
        date: "2026-12-09",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 18,
        date: "2026-12-09",
        item: "วันเกิดเป่าได้",
        price: 79,
        extra: 0,
        clip: 0
    },

    {
        id: 19,
        date: "2026-12-09",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 20,
        date: "2026-12-09",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 21,
        date: "2026-12-10",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 22,
        date: "2026-12-10",
        item: "วันเกิดเป่าได้",
        price: 79,
        extra: 0,
        clip: 0
    },

    {
        id: 23,
        date: "2026-12-11",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 24,
        date: "2026-12-11",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 25,
        date: "2026-12-13",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 26,
        date: "2026-12-13",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 27,
        date: "2026-12-13",
        item: "เว็บไซต์วันเกิด/ครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 28,
        date: "2026-12-13",
        item: "วันเกิดเป่าได้",
        price: 79,
        extra: 0,
        clip: 0
    },

    {
        id: 29,
        date: "2026-12-13",
        item: "ตัดคลิป",
        price: 0,
        extra: 0,
        clip: 160
    },

    {
        id: 30,
        date: "2026-12-14",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 31,
        date: "2026-12-15",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 32,
        date: "2026-12-16",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 33,
        date: "2026-12-16",
        item: "วันเกิดเป่าได้",
        price: 79,
        extra: 0,
        clip: 0
    },

    {
        id: 34,
        date: "2026-12-16",
        item: "bookครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 35,
        date: "2026-12-17",
        item: "bookครบรอบ",
        price: 149,
        extra: 79,
        clip: 0
    },

    {
        id: 36,
        date: "2026-12-21",
        item: "bookครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    },

    {
        id: 37,
        date: "2026-12-22",
        item: "sswk",
        price: 129,
        extra: 0,
        clip: 0
    },

    {
        id: 38,
        date: "2026-12-22",
        item: "sswk",
        price: 129,
        extra: 59,
        clip: 0
    },

    {
        id: 39,
        date: "2026-12-23",
        item: "book วันเกิด",
        price: 119,
        extra: 0,
        clip: 0
    },

    {
        id: 40,
        date: "2026-12-23",
        item: "bookครบรอบ",
        price: 149,
        extra: 0,
        clip: 0
    }

];


/* =========================================
   STATE
========================================= */

let orders = loadOrders();

let salesChart = null;

let productChart = null;


/* =========================================
   DOM
========================================= */

const totalSalesEl =
    document.getElementById("totalSales");

const totalOrdersEl =
    document.getElementById("totalOrders");

const weeklyAverageEl =
    document.getElementById("weeklyAverage");

const dailyAverageEl =
    document.getElementById("dailyAverage");

const bestProductEl =
    document.getElementById("bestProduct");

const bestProductCountEl =
    document.getElementById("bestProductCount");

const latestDateEl =
    document.getElementById("latestDate");

const rankingEl =
    document.getElementById("ranking");

const dailySummaryEl =
    document.getElementById("dailySummary");

const tableBodyEl =
    document.getElementById("tableBody");

const searchInput =
    document.getElementById("searchInput");

const filterDate =
    document.getElementById("filterDate");

const modal =
    document.getElementById("modal");

const orderForm =
    document.getElementById("orderForm");

const modalTitle =
    document.getElementById("modalTitle");

const orderId =
    document.getElementById("orderId");

const orderDate =
    document.getElementById("orderDate");

const orderItem =
    document.getElementById("orderItem");

const orderPrice =
    document.getElementById("orderPrice");

const orderExtra =
    document.getElementById("orderExtra");

const orderClip =
    document.getElementById("orderClip");

const preview =
    document.getElementById("preview");

const toast =
    document.getElementById("toast");


/* =========================================
   FORMAT
========================================= */

function formatMoney(value) {

    return "฿" + Number(value || 0)
        .toLocaleString("th-TH", {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2
        });

}


function formatDate(dateString) {

    if (!dateString) {
        return "-";
    }

    const date =
        new Date(dateString + "T00:00:00");

    const day =
        String(date.getDate()).padStart(2, "0");

    const month =
        date.toLocaleDateString("th-TH", {
            month: "short"
        });

    const year =
        date.getFullYear() + 543;

    return `${day} ${month} ${year}`;

}


function getOrderTotal(order) {

    return (
        Number(order.price || 0) +
        Number(order.extra || 0) +
        Number(order.clip || 0)
    );

}


/* =========================================
   LOAD / SAVE
========================================= */

function loadOrders() {

    try {

        const saved =
            localStorage.getItem(STORAGE_KEY);

        if (!saved) {

            return [...defaultOrders];

        }

        const parsed =
            JSON.parse(saved);

        if (!Array.isArray(parsed)) {

            return [...defaultOrders];

        }

        return parsed;

    } catch (error) {

        console.error(
            "โหลดข้อมูลไม่สำเร็จ:",
            error
        );

        return [...defaultOrders];

    }

}


/* =========================================
   SAVE + REALTIME SYNC
========================================= */

function saveOrders() {

    try {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(orders)
        );

        /*
           ส่ง Event ให้ส่วนอื่นของหน้า
           อัปเดตทันที
        */

        window.dispatchEvent(
            new CustomEvent(
                "jipyebp-data-updated",
                {
                    detail: {
                        orders: [...orders]
                    }
                }
            )
        );

    } catch (error) {

        console.error(
            "บันทึกข้อมูลไม่สำเร็จ:",
            error
        );

    }

}


/* =========================================
   REFRESH DATA
   ใช้สำหรับ Realtime
========================================= */

function refreshDashboard() {

    renderSummary();

    renderRanking();

    renderDaily();

    renderTable();

    renderSalesChart();

    renderProductChart();

}


/* =========================================
   RENDER ALL
========================================= */

function renderAll() {

    /*
       บันทึกก่อน
       เพื่อให้ข้อมูลล่าสุดอยู่ใน localStorage
    */

    saveOrders();

    refreshDashboard();

}


/* =========================================
   SUMMARY
========================================= */

function renderSummary() {

    const total =
        orders.reduce(
            (sum, order) =>
                sum + getOrderTotal(order),
            0
        );


    const count =
        orders.length;


    if (totalSalesEl) {

        totalSalesEl.textContent =
            formatMoney(total);

    }


    if (totalOrdersEl) {

        totalOrdersEl.textContent =
            count.toLocaleString("th-TH");

    }


    /* -------------------------
       Dates
    ------------------------- */

    const dates =
        orders
            .map(order => order.date)
            .filter(Boolean)
            .sort();


    if (dates.length === 0) {

        if (weeklyAverageEl) {

            weeklyAverageEl.textContent =
                formatMoney(0);

        }

        if (dailyAverageEl) {

            dailyAverageEl.textContent =
                formatMoney(0);

        }

        if (latestDateEl) {

            latestDateEl.textContent =
                "-";

        }

    } else {

        const first =
            new Date(
                dates[0] + "T00:00:00"
            );

        const last =
            new Date(
                dates[dates.length - 1] +
                "T00:00:00"
            );


        const diff =
            Math.floor(
                (
                    last - first
                ) /
                (1000 * 60 * 60 * 24)
            ) + 1;


        const dailyAverage =
            diff > 0
                ? total / diff
                : total;


        const weeklyAverage =
            dailyAverage * 7;


        if (dailyAverageEl) {

            dailyAverageEl.textContent =
                formatMoney(dailyAverage);

        }


        if (weeklyAverageEl) {

            weeklyAverageEl.textContent =
                formatMoney(weeklyAverage);

        }


        if (latestDateEl) {

            latestDateEl.textContent =
                `${formatDate(
                    dates[dates.length - 1]
                )} · อัปเดตล่าสุด`;

        }

    }


    /* -------------------------
       Best Product
    ------------------------- */

    const productCounts = {};


    orders.forEach(order => {

        const item =
            String(order.item || "").trim();


        if (!item) return;


        /*
           ตัดคลิปไม่ถือเป็นสินค้า
        */

        if (
            item.toLowerCase() ===
            "ตัดคลิป"
        ) {
            return;
        }


        productCounts[item] =
            (productCounts[item] || 0) + 1;

    });


    const products =
        Object.entries(productCounts)
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    if (products.length > 0) {

        if (bestProductEl) {

            bestProductEl.textContent =
                products[0][0];

        }


        if (bestProductCountEl) {

            bestProductCountEl.textContent =
                `${products[0][1].toLocaleString(
                    "th-TH"
                )} ออเดอร์`;

        }

    } else {

        if (bestProductEl) {

            bestProductEl.textContent =
                "-";

        }


        if (bestProductCountEl) {

            bestProductCountEl.textContent =
                "0 ออเดอร์";

        }

    }

}


/* =========================================
   RANKING
========================================= */

function renderRanking() {

    if (!rankingEl) return;


    const counts = {};


    orders.forEach(order => {

        const item =
            String(order.item || "").trim();


        if (!item) return;


        if (
            item.toLowerCase() ===
            "ตัดคลิป"
        ) {
            return;
        }


        counts[item] =
            (counts[item] || 0) + 1;

    });


    const ranking =
        Object.entries(counts)
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    if (ranking.length === 0) {

        rankingEl.innerHTML = `
            <div class="empty-state">
                ยังไม่มีข้อมูลสินค้า
            </div>
        `;

        return;

    }


    const max =
        ranking[0][1];


    rankingEl.innerHTML =
        ranking
            .map(
                ([name, count], index) => {

                    const width =
                        (count / max) * 100;


                    return `

                        <div class="ranking-item">

                            <div class="ranking-top">

                                <div class="ranking-name">

                                    <div class="rank-number">
                                        ${index + 1}
                                    </div>

                                    <div class="rank-name-text">
                                        ${escapeHTML(name)}
                                    </div>

                                </div>

                                <div class="rank-count">
                                    ${count.toLocaleString("th-TH")} ออเดอร์
                                </div>

                            </div>

                            <div class="progress">

                                <div
                                    class="progress-bar"
                                    style="width:${width}%"
                                ></div>

                            </div>

                        </div>

                    `;

                }
            )
            .join("");

}


/* =========================================
   DAILY
========================================= */

function renderDaily() {

    if (!dailySummaryEl) return;


    const daily = {};


    orders.forEach(order => {

        if (!order.date) return;


        daily[order.date] =
            (daily[order.date] || 0) +
            getOrderTotal(order);

    });


    const dates =
        Object.keys(daily)
            .sort()
            .reverse();


    if (dates.length === 0) {

        dailySummaryEl.innerHTML = `
            <div class="empty-state">
                ยังไม่มีข้อมูลยอดขาย
            </div>
        `;

        return;

    }


    dailySummaryEl.innerHTML =
        dates
            .map(date => {

                return `

                    <div class="daily-item">

                        <div class="daily-date">
                            ${formatDate(date)}
                        </div>

                        <div class="daily-total">
                            ${formatMoney(daily[date])}
                        </div>

                    </div>

                `;

            })
            .join("");

}


/* =========================================
   TABLE
========================================= */

function renderTable() {

    if (!tableBodyEl) return;


    const keyword =
        searchInput
            ? searchInput.value
                .trim()
                .toLowerCase()
            : "";


    const selectedDate =
        filterDate
            ? filterDate.value
            : "";


    let filtered =
        [...orders];


    if (keyword) {

        filtered =
            filtered.filter(order =>
                String(order.item || "")
                    .toLowerCase()
                    .includes(keyword)
            );

    }


    if (selectedDate) {

        filtered =
            filtered.filter(
                order =>
                    order.date === selectedDate
            );

    }


    filtered.sort(
        (a, b) => {

            if (a.date === b.date) {

                return Number(b.id) -
                    Number(a.id);

            }

            return b.date.localeCompare(
                a.date
            );

        }
    );


    if (filtered.length === 0) {

        tableBodyEl.innerHTML = `

            <tr>

                <td
                    colspan="7"
                    class="empty-state"
                >
                    ไม่พบข้อมูล
                </td>

            </tr>

        `;

        return;

    }


    tableBodyEl.innerHTML =
        filtered
            .map(order => {

                const total =
                    getOrderTotal(order);


                return `

                    <tr>

                        <td>
                            ${formatDate(order.date)}
                        </td>

                        <td>
                            ${escapeHTML(order.item)}
                        </td>

                        <td class="price-cell">
                            ${formatMoney(order.price)}
                        </td>

                        <td>
                            ${formatMoney(order.extra)}
                        </td>

                        <td>
                            ${formatMoney(order.clip)}
                        </td>

                        <td class="total-cell">
                            ${formatMoney(total)}
                        </td>

                        <td>

                            <div class="action-buttons">

                                <button
                                    class="table-btn"
                                    onclick="editOrder(${order.id})"
                                >
                                    แก้ไข
                                </button>

                                <button
                                    class="table-btn delete"
                                    onclick="deleteOrder(${order.id})"
                                >
                                    ลบ
                                </button>

                            </div>

                        </td>

                    </tr>

                `;

            })
            .join("");

}


/* =========================================
   SALES CHART
========================================= */

function renderSalesChart() {

    const canvas =
        document.getElementById("salesChart");


    if (!canvas) return;


    const daily = {};


    orders.forEach(order => {

        if (!order.date) return;


        daily[order.date] =
            (daily[order.date] || 0) +
            getOrderTotal(order);

    });


    const dates =
        Object.keys(daily).sort();


    const labels =
        dates.map(date =>
            formatDate(date)
        );


    const values =
        dates.map(date =>
            daily[date]
        );


    if (salesChart) {

        salesChart.destroy();

        salesChart = null;

    }


    salesChart =
        new Chart(
            canvas.getContext("2d"),
            {

                type: "line",

                data: {

                    labels,

                    datasets: [

                        {

                            label:
                                "ยอดขาย",

                            data:
                                values,

                            borderColor:
                                "#c91f36",

                            backgroundColor:
                                "rgba(201,31,54,.10)",

                            borderWidth:
                                2.5,

                            fill:
                                true,

                            tension:
                                .35,

                            pointRadius:
                                4,

                            pointHoverRadius:
                                6

                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    animation: {

                        duration: 300

                    },

                    interaction: {

                        intersect: false,

                        mode: "index"

                    },

                    plugins: {

                        legend: {

                            display: false

                        },

                        tooltip: {

                            callbacks: {

                                label:
                                    context =>
                                        " " +
                                        formatMoney(
                                            context.raw
                                        )

                            }

                        }

                    },

                    scales: {

                        y: {

                            beginAtZero: true,

                            ticks: {

                                callback:
                                    value =>
                                        "฿" +
                                        Number(value)
                                            .toLocaleString(
                                                "th-TH"
                                            )

                            },

                            grid: {

                                color:
                                    "#eeeeef"

                            }

                        },

                        x: {

                            grid: {

                                display: false

                            }

                        }

                    }

                }

            }
        );

}


/* =========================================
   PRODUCT CHART
========================================= */

function renderProductChart() {

    const canvas =
        document.getElementById("productChart");


    if (!canvas) return;


    const counts = {};


    orders.forEach(order => {

        const item =
            String(order.item || "").trim();


        if (!item) return;


        if (
            item.toLowerCase() ===
            "ตัดคลิป"
        ) {
            return;
        }


        counts[item] =
            (counts[item] || 0) + 1;

    });


    const products =
        Object.entries(counts)
            .sort(
                (a, b) =>
                    b[1] - a[1]
            );


    const labels =
        products.map(
            item => item[0]
        );


    const values =
        products.map(
            item => item[1]
        );


    if (productChart) {

        productChart.destroy();

        productChart = null;

    }


    productChart =
        new Chart(
            canvas.getContext("2d"),
            {

                type: "bar",

                data: {

                    labels,

                    datasets: [

                        {

                            label:
                                "จำนวนออเดอร์",

                            data:
                                values,

                            backgroundColor:
                                "#c91f36",

                            borderRadius:
                                7,

                            borderSkipped:
                                false

                        }

                    ]

                },

                options: {

                    responsive: true,

                    maintainAspectRatio: false,

                    animation: {

                        duration: 300

                    },

                    indexAxis: "y",

                    plugins: {

                        legend: {

                            display: false

                        }

                    },

                    scales: {

                        x: {

                            beginAtZero: true,

                            ticks: {

                                precision: 0

                            },

                            grid: {

                                color:
                                    "#eeeeef"

                            }

                        },

                        y: {

                            grid: {

                                display: false

                            }

                        }

                    }

                }

            }
        );

}


/* =========================================
   MODAL
========================================= */

function openAddModal() {

    modalTitle.textContent =
        "เพิ่มออเดอร์";


    orderId.value = "";


    orderDate.value =
        new Date()
            .toISOString()
            .slice(0, 10);


    orderItem.value = "";

    orderPrice.value = 0;

    orderExtra.value = 0;

    orderClip.value = 0;


    updatePreview();


    modal.classList.add("active");


    setTimeout(
        () => {

            orderItem.focus();

        },
        100
    );

}


function closeModal() {

    modal.classList.remove(
        "active"
    );

}


function editOrder(id) {

    const order =
        orders.find(
            item =>
                Number(item.id) ===
                Number(id)
        );


    if (!order) return;


    modalTitle.textContent =
        "แก้ไขออเดอร์";


    orderId.value =
        order.id;


    orderDate.value =
        order.date;


    orderItem.value =
        order.item;


    orderPrice.value =
        order.price || 0;


    orderExtra.value =
        order.extra || 0;


    orderClip.value =
        order.clip || 0;


    updatePreview();


    modal.classList.add(
        "active"
    );

}


function deleteOrder(id) {

    const order =
        orders.find(
            item =>
                Number(item.id) ===
                Number(id)
        );


    if (!order) return;


    const confirmed =
        confirm(
            `ต้องการลบ "${order.item}" หรือไม่?`
        );


    if (!confirmed) return;


    orders =
        orders.filter(
            item =>
                Number(item.id) !==
                Number(id)
        );


    /*
       บันทึกทันที
       และอัปเดตทุกส่วน
    */

    renderAll();


    showToast(
        "ลบข้อมูลเรียบร้อย"
    );

}


/* =========================================
   PREVIEW
========================================= */

function updatePreview() {

    if (
        !orderPrice ||
        !orderExtra ||
        !orderClip ||
        !preview
    ) {
        return;
    }


    const price =
        Number(
            orderPrice.value || 0
        );


    const extra =
        Number(
            orderExtra.value || 0
        );


    const clip =
        Number(
            orderClip.value || 0
        );


    preview.textContent =
        formatMoney(
            price +
            extra +
            clip
        );

}


/* =========================================
   FORM SUBMIT
========================================= */

if (orderForm) {

    orderForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();


            const id =
                orderId.value;


            const data = {

                date:
                    orderDate.value,

                item:
                    orderItem.value.trim(),

                price:
                    Number(
                        orderPrice.value || 0
                    ),

                extra:
                    Number(
                        orderExtra.value || 0
                    ),

                clip:
                    Number(
                        orderClip.value || 0
                    )

            };


            if (!data.date) {

                alert(
                    "กรุณาเลือกวันที่"
                );

                return;

            }


            if (!data.item) {

                alert(
                    "กรุณากรอกชื่อสินค้า"
                );

                return;

            }


            if (id) {

                const index =
                    orders.findIndex(
                        order =>
                            Number(order.id) ===
                            Number(id)
                    );


                if (index !== -1) {

                    orders[index] = {

                        ...orders[index],

                        ...data

                    };

                }


                showToast(
                    "แก้ไขข้อมูลเรียบร้อย"
                );

            } else {

                const newOrder = {

                    id:
                        Date.now(),

                    ...data

                };


                orders.push(
                    newOrder
                );


                showToast(
                    "เพิ่มออเดอร์เรียบร้อย"
                );

            }


            /*
               สำคัญ:
               renderAll จะ save + refresh
               ทันที
            */

            closeModal();

            renderAll();

        }
    );

}


/* =========================================
   INPUT PREVIEW
========================================= */

[
    orderPrice,
    orderExtra,
    orderClip
]
.forEach(input => {

    if (!input) return;


    input.addEventListener(
        "input",
        updatePreview
    );

});


/* =========================================
   SEARCH
========================================= */

if (searchInput) {

    searchInput.addEventListener(
        "input",
        renderTable
    );

}


if (filterDate) {

    filterDate.addEventListener(
        "change",
        renderTable
    );

}


const clearFilter =
    document.getElementById(
        "clearFilter"
    );


if (clearFilter) {

    clearFilter.addEventListener(
        "click",
        function() {

            if (searchInput) {

                searchInput.value = "";

            }


            if (filterDate) {

                filterDate.value = "";

            }


            renderTable();

        }
    );

}


/* =========================================
   BUTTONS
========================================= */

const addBtn =
    document.getElementById(
        "addBtn"
    );


if (addBtn) {

    addBtn.addEventListener(
        "click",
        openAddModal
    );

}


const addBtn2 =
    document.getElementById(
        "addBtn2"
    );


if (addBtn2) {

    addBtn2.addEventListener(
        "click",
        openAddModal
    );

}


const closeModalBtn =
    document.getElementById(
        "closeModal"
    );


if (closeModalBtn) {

    closeModalBtn.addEventListener(
        "click",
        closeModal
    );

}


const cancelModal =
    document.getElementById(
        "cancelModal"
    );


if (cancelModal) {

    cancelModal.addEventListener(
        "click",
        closeModal
    );

}


const modalOverlay =
    document.querySelector(
        ".modal-overlay"
    );


if (modalOverlay) {

    modalOverlay.addEventListener(
        "click",
        closeModal
    );

}


document.addEventListener(
    "keydown",
    function(event) {

        if (
            event.key === "Escape" &&
            modal &&
            modal.classList.contains(
                "active"
            )
        ) {

            closeModal();

        }

    }
);


/* =========================================
   TOAST
========================================= */

let toastTimer = null;


function showToast(message) {

    if (!toast) return;


    toast.textContent =
        message;


    toast.classList.add(
        "show"
    );


    clearTimeout(
        toastTimer
    );


    toastTimer =
        setTimeout(
            () => {

                toast.classList.remove(
                    "show"
                );

            },
            2500
        );

}


/* =========================================
   EXPORT
========================================= */

function exportData() {

    const data =
        JSON.stringify(
            orders,
            null,
            2
        );


    const blob =
        new Blob(
            [data],
            {
                type:
                    "application/json"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href =
        url;


    link.download =
        `jipyebp-sales-${new Date()
            .toISOString()
            .slice(0, 10)
        }.json`;


    document.body.appendChild(
        link
    );


    link.click();


    link.remove();


    URL.revokeObjectURL(
        url
    );


    showToast(
        "สำรองข้อมูลเรียบร้อย"
    );

}


/* =========================================
   IMPORT
========================================= */

const exportBtn =
    document.getElementById(
        "exportBtn"
    );


if (exportBtn) {

    exportBtn.addEventListener(
        "click",
        exportData
    );

}


const importBtn =
    document.getElementById(
        "importBtn"
    );


if (importBtn) {

    importBtn.addEventListener(
        "click",
        function() {

            const input =
                document.getElementById(
                    "importFile"
                );


            if (input) {

                input.click();

            }

        }
    );

}


const importFile =
    document.getElementById(
        "importFile"
    );


if (importFile) {

    importFile.addEventListener(
        "change",
        importData
    );

}


function importData(event) {

    const file =
        event.target.files[0];


    if (!file) return;


    const reader =
        new FileReader();


    reader.onload =
        function(e) {

            try {

                const imported =
                    JSON.parse(
                        e.target.result
                    );


                if (
                    !Array.isArray(
                        imported
                    )
                ) {

                    throw new Error(
                        "Invalid data"
                    );

                }


                const confirmed =
                    confirm(
                        `ต้องการนำเข้าข้อมูล ${imported.length} ออเดอร์หรือไม่?\n\nข้อมูลเดิมจะถูกแทนที่`
                    );


                if (!confirmed) {

                    event.target.value = "";

                    return;

                }


                orders =
                    imported.map(
                        (order, index) => ({

                            id:
                                order.id ||
                                Date.now() +
                                index,

                            date:
                                order.date || "",

                            item:
                                order.item || "",

                            price:
                                Number(
                                    order.price || 0
                                ),

                            extra:
                                Number(
                                    order.extra || 0
                                ),

                            clip:
                                Number(
                                    order.clip || 0
                                )

                        })
                    );


                /*
                   บันทึก + อัปเดตทันที
                */

                renderAll();


                showToast(
                    "นำเข้าข้อมูลเรียบร้อย"
                );


            } catch (error) {

                console.error(
                    error
                );


                alert(
                    "ไฟล์ข้อมูลไม่ถูกต้อง"
                );

            }


            event.target.value = "";

        };


    reader.readAsText(
        file
    );

}


/* =========================================
   RESET TO 40 DEFAULT ORDERS
========================================= */

function resetToDefault() {

    const confirmed =
        confirm(
            "ต้องการรีเซ็ตข้อมูลกลับเป็น 40 ออเดอร์เริ่มต้นหรือไม่?"
        );


    if (!confirmed) return;


    orders =
        defaultOrders.map(
            order => ({
                ...order
            })
        );


    renderAll();


    showToast(
        "รีเซ็ตข้อมูลเป็น 40 ออเดอร์แล้ว"
    );

}


/* =========================================
   SNOW
========================================= */

function createSnow() {

    const snow =
        document.getElementById(
            "snow"
        );


    if (!snow) return;


    const count =
        window.innerWidth < 700
            ? 35
            : 70;


    snow.innerHTML = "";


    for (
        let i = 0;
        i < count;
        i++
    ) {

        const flake =
            document.createElement(
                "span"
            );


        flake.className =
            "snowflake";


        const size =
            Math.random() * 5 + 3;


        const left =
            Math.random() * 100;


        const duration =
            Math.random() * 8 + 7;


        const delay =
            Math.random() * -15;


        flake.style.width =
            `${size}px`;


        flake.style.height =
            `${size}px`;


        flake.style.left =
            `${left}%`;


        flake.style.animationDuration =
            `${duration}s`;


        flake.style.animationDelay =
            `${delay}s`;


        snow.appendChild(
            flake
        );

    }

}


/* =========================================
   ESCAPE HTML
========================================= */

function escapeHTML(value) {

    return String(value ?? "")
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


/* =========================================
   REALTIME CROSS-TAB SYNC
========================================= */

window.addEventListener(
    "storage",
    function(event) {

        /*
           localStorage storage event
           จะทำงานเมื่อข้อมูลเปลี่ยน
           จากอีกแท็บ / อีกหน้าต่าง
        */

        if (
            event.key !== STORAGE_KEY
        ) {
            return;
        }


        try {

            const updated =
                JSON.parse(
                    event.newValue
                );


            if (
                Array.isArray(updated)
            ) {

                orders =
                    updated;


                refreshDashboard();

            }

        } catch (error) {

            console.error(
                "Realtime sync error:",
                error
            );

        }

    }
);


/* =========================================
   REALTIME SAME PAGE SYNC
========================================= */

window.addEventListener(
    "jipyebp-data-updated",
    function(event) {

        /*
           ป้องกันข้อมูลเก่า
           และ refresh UI ทันที
        */

        if (
            event.detail &&
            Array.isArray(
                event.detail.orders
            )
        ) {

            orders =
                [...event.detail.orders];

        }

    }
);


/* =========================================
   AUTO REFRESH
   ตรวจ localStorage ทุก 1 วินาที
   เผื่อเปิดหลายหน้าหรือมีการเปลี่ยนข้อมูล
========================================= */

let lastStorageData =
    localStorage.getItem(
        STORAGE_KEY
    );


setInterval(
    function() {

        const currentData =
            localStorage.getItem(
                STORAGE_KEY
            );


        if (
            currentData !==
            lastStorageData
        ) {

            lastStorageData =
                currentData;


            try {

                const updated =
                    JSON.parse(
                        currentData
                    );


                if (
                    Array.isArray(
                        updated
                    )
                ) {

                    orders =
                        updated;


                    refreshDashboard();

                }

            } catch (error) {

                console.error(
                    "Auto sync error:",
                    error
                );

            }

        }

    },
    1000
);


/* =========================================
   WINDOW RESIZE
========================================= */

let resizeTimer;


window.addEventListener(
    "resize",
    function() {

        clearTimeout(
            resizeTimer
        );


        resizeTimer =
            setTimeout(
                createSnow,
                250
            );

    }
);


/* =========================================
   START
========================================= */

createSnow();

renderAll();


/* =========================================
   CHECK TOTAL
========================================= */

console.log(
    "===================================="
);

console.log(
    "JIPYEBP SALES DASHBOARD"
);

console.log(
    "จำนวนออเดอร์:",
    orders.length
);


const checkTotal =
    orders.reduce(
        (sum, order) =>
            sum + getOrderTotal(order),
        0
    );


console.log(
    "ยอดขายรวม:",
    formatMoney(checkTotal)
);


console.log(
    "===================================="
);