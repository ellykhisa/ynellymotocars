// Format numbers as Kenyan Shillings
function formatKsh(amount) {
    return 'Ksh ' + Number(amount).toLocaleString('en-KE');
}

// Default initial car listings
let cars = [
    {
        id: 1,
        make: 'Toyota',
        model: 'Land Cruiser Prado TX',
        year: 2020,
        price: 6850000,
        type: 'SUV',
        mileage: 42000,
        transmission: 'Automatic',
        fuel: 'Diesel',
        location: 'Nairobi, Kilimani',
        desc: 'Immaculate TX-L package, leather seats, sunroof, low mileage, ready for immediate transfer.',
        image: 'tx.webp'
    },
    {
        id: 2,
        make: 'Mazda',
        model: 'CX-5',
        year: 2019,
        price: 2650000,
        type: 'SUV',
        mileage: 58000,
        transmission: 'Automatic',
        fuel: 'Petrol',
        location: 'Mombasa',
        desc: 'Clean Skyactiv engine, reverse camera, adaptive cruise control, well maintained.',
        image: 'mazda.jpg'
    },
    {
        id: 3,
        make: 'Mercedes-Benz',
        model: 'C200 AMG Line',
        year: 2018,
        price: 3900000,
        type: 'Sedan',
        mileage: 49000,
        transmission: 'Automatic',
        fuel: 'Petrol',
        location: 'Nairobi, Westlands',
        desc: 'Sleek executive sedan with panoramic roof, Burmester sound system, and full service history.',
        image: 'c200.webp'
    },
    {
        id: 4,
        make: 'Volkswagen',
        model: 'Golf GTI',
        year: 2017,
        price: 2150000,
        type: 'Hatchback',
        mileage: 64000,
        transmission: 'Automatic',
        fuel: 'Petrol',
        location: 'Kisumu',
        desc: 'Sporty hatchback in great condition. DSG gearbox, plaid seats, brand new tires.',
        image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80'
    },
    {
        id: 4,
        make: ' 2016 Mercedes-Benz S class 550',
        model: 'S-Class 550',
        year: 2022,
        price: 8150000,
        type: 'sedan',
        mileage: 64000,
        transmission: 'Automatic',
        fuel: 'Petrol',
        location: 'Kisumu',
        desc: ' luxury sedan in great condition. DSG gearbox, plaid seats, brand new tires.',
        image: 'sclass.webp'
    },
    {
        id: 5,
        make: 'Toyota',
        model: 'RAV4 Hybrid',
        year: 2021,
        price: 4950000,
        type: 'SUV',
        mileage: 86000,
        transmission: 'AUTOMATIC',
        fuel: 'Diesel',
        location: 'Nairobi',
        desc: 'Clean and well-maintained SUV with excellent fuel efficiency.',
        image: 'RAV4.WEBP'
    },
    {
        id: 5,
        make: 'Toyota',
        model: 'Hilux Double Cab',
        year: 2021,
        price: 4950000,
        type: 'Pickup',
        mileage: 35000,
        transmission: 'Manual',
        fuel: 'Diesel',
        location: 'Nakuru',
        desc: 'Heavy-duty 4x4 pickup, ideal for both business and adventure. Accident-free.',
        image: 'hillux.jpg'
    },
    {
        id: 6,
        make: 'Subaru',
        model: 'Forester XT',
        year: 2018,
        price: 2450000,
        type: 'SUV',
        mileage: 61000,
        transmission: 'Automatic',
        fuel: 'Petrol',
        location: 'Eldoret',
        desc: 'Turbocharged AWD SUV, EyeSight safety package, heated seats, clean interior.',
        image: 'subaru.webp'
    }
];

let uploadedImageData = '';

// Preview uploaded image
document.getElementById('carImageFile').addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(event) {
        uploadedImageData = event.target.result;
        document.getElementById('imagePreview').src = uploadedImageData;
        document.getElementById('imagePreviewContainer').classList.remove('hidden');
    };
    reader.readAsDataURL(file);
});

function renderCars() {
    const grid = document.getElementById('carGrid');
    const filterBody = document.getElementById('filterBody').value;
    const sortOrder = document.getElementById('sortOrder').value;
    const searchQuery = document.getElementById('heroSearch').value.toLowerCase();
    const maxPrice = Number(document.getElementById('heroPrice').value) || Infinity;

    let filtered = cars.filter(car => {
        const matchesType = !filterBody || car.type === filterBody;
        const matchesSearch = !searchQuery || 
            `${car.make} ${car.model} ${car.location}`.toLowerCase().includes(searchQuery);
        const matchesPrice = car.price <= maxPrice;
        return matchesType && matchesSearch && matchesPrice;
    });

    if (sortOrder === 'price-low') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-high') {
        filtered.sort((a, b) => b.price - a.price);
    } else {
        filtered.sort((a, b) => b.id - a.id);
    }

    document.getElementById('carCount').innerText = filtered.length;

    if (filtered.length === 0) {
        grid.innerHTML = `<div class="col-span-full text-center py-12 text-slate-500">No cars match your search criteria. Try adjusting the filters.</div>`;
        return;
    }

    grid.innerHTML = filtered.map(car => `
        <div class="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg border border-slate-200 transition group flex flex-col">
            <div class="relative h-52 overflow-hidden">
                <img src="${car.image}" alt="${car.make} ${car.model}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                <span class="absolute top-3 left-3 bg-white/90 text-slate-900 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    ${car.type}
                </span>
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <div class="flex justify-between items-start gap-2 mb-2">
                    <h3 class="text-lg font-bold text-slate-900 leading-tight">${car.year} ${car.make} ${car.model}</h3>
                </div>
                <p class="text-2xl font-extrabold text-blue-600 mb-3">${formatKsh(car.price)}</p>
                <div class="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <span><i class="fa-solid fa-gauge mr-1"></i> ${Number(car.mileage).toLocaleString()} km</span>
                    <span><i class="fa-solid fa-gear mr-1"></i> ${car.transmission}</span>
                    <span><i class="fa-solid fa-gas-pump mr-1"></i> ${car.fuel}</span>
                </div>
                <div class="mt-auto flex items-center justify-between pt-4 border-t border-slate-100">
                    <span class="text-xs text-slate-500"><i class="fa-solid fa-location-dot text-blue-500 mr-1"></i> ${car.location}</span>
                    <button onclick="openDetailModal(${car.id})" class="text-sm font-semibold text-blue-600 hover:text-blue-800">
                        View Details &rarr;
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function applyHeroSearch() {
    const heroType = document.getElementById('heroType').value;
    if (heroType) {
        document.getElementById('filterBody').value = heroType;
    }
    renderCars();
    document.getElementById('inventory').scrollIntoView({ behavior: 'smooth' });
}

// Modal controls
function openSellModal() {
    document.getElementById('sellModal').classList.remove('hidden');
}
function closeSellModal() {
    document.getElementById('sellModal').classList.add('hidden');
}

function handleCarUpload(e) {
    e.preventDefault();
    const newCar = {
        id: Date.now(),
        make: document.getElementById('carMake').value,
        model: document.getElementById('carModel').value,
        year: document.getElementById('carYear').value,
        price: Number(document.getElementById('carPrice').value),
        type: document.getElementById('carType').value,
        mileage: Number(document.getElementById('carMileage').value),
        transmission: document.getElementById('carTrans').value,
        fuel: document.getElementById('carFuel').value,
        location: document.getElementById('carLocation').value,
        desc: document.getElementById('carDesc').value || 'Well-maintained vehicle available for viewing.',
        image: uploadedImageData || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80'
    };

    cars.unshift(newCar);
    renderCars();
    e.target.reset();
    uploadedImageData = '';
    document.getElementById('imagePreviewContainer').classList.add('hidden');
    closeSellModal();
    document.getElementById('inventory').scrollIntoView({ behavior: 'smooth' });
}

function openDetailModal(id) {
    const car = cars.find(c => c.id === id);
    if (!car) return;
    document.getElementById('detailImg').src = car.image;
    document.getElementById('detailType').innerText = car.type;
    document.getElementById('detailTitle').innerText = `${car.year} ${car.make} ${car.model}`;
    document.getElementById('detailPrice').innerText = formatKsh(car.price);
    document.getElementById('detailDesc').innerText = car.desc;
    document.getElementById('detailYear').innerText = car.year;
    document.getElementById('detailMileage').innerText = `${Number(car.mileage).toLocaleString()} km`;
    document.getElementById('detailTrans').innerText = car.transmission;
    document.getElementById('detailFuel').innerText = car.fuel;
    document.getElementById('detailModal').classList.remove('hidden');
}

function closeDetailModal() {
    document.getElementById('detailModal').classList.add('hidden');
}

function handleTestDrive(e) {
    e.preventDefault();
    alert('Request sent! The seller will contact you shortly to arrange a viewing.');
    e.target.reset();
    closeDetailModal();
}

// Initial render
renderCars();