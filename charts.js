const ctx = document.getElementById('barChart').getContext('2d');
const ct2 = document.getElementById('pieChart').getContext('2d');
const ct3 = document.getElementById('lineChart').getContext('2d');

const datasetByAge = {
    "all": [9.71, 7.82, 4.53, 4.40, 3.13, 2.58],
    "18-30": [3.5, 3.1, 2.2, 2.0, 1.5, 1.2],
    "31-50": [7.8, 6.9, 4.0, 3.8, 2.7, 2.0],
    "51+": [12.1, 10.5, 6.2, 5.9, 4.0, 3.5]
};
const datasetByGender = {
    "all": [67, 33],
    "18-30": [65, 35],
    "31-50": [74, 26],
    "51+": [65, 34]
};
const datasetByYear = {
    "all": [3,3.6,4.5,6.7,2.1,9.8],
    "18-30": [3,6,5,9,2.1,1],
    "31-50": [3,3.9,4.5,3.7,9,2],
    "51+": [3,3.6,7,6.9,9,2]
};

const labels = ['former', 'ever', 'not current', 'current', 'never', 'No Info'];
const labelsGender = ['Male', 'Female'];
const labelsYears=['2019', '2020', '2021', '2022', '2023', '2024'];

const colors=["#009688","#009688","#009688","#009688","#009688","#009688"]
const colorspie=["#009688","#e5ad8fff"]

const chart = new Chart(ctx, {
    type: 'bar',
    data: {
        labels: labels,
        datasets: [{
            label: '% Enfermedades Cardíacas',
            data: datasetByAge["all"],
            backgroundColor: colors
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: value => value.toLocaleString()
                }
            }
        },
        plugins: {
            legend: { display: false },
            title: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: ctx => `${ctx.parsed.y}%`
                }
            }
        }
    }
});

const chart2 = new Chart(ct2, {
    type: 'pie',
    data: {
        labels: labelsGender,
        datasets: [{
            label: '% Enfermedades Cardíacas',
            data: datasetByGender["all"],
            backgroundColor: colorspie
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                ticks: {
                    callback: value => value.toLocaleString()
                }
            }
        },
        plugins: {
            legend: { display: false },
            title: {
                display: false
            },
            tooltip: {
                callbacks: {
                    label: context => `${context.label}: ${context.parsed}%`
                }
            }
        }
    }
});



// Gráfico de Línea - AÑADIDO
const chart3 = new Chart(ct3, {
    type: 'line',
    data: {
        labels: labelsYears,
        datasets: [{
            label: '% Enfermedades Cardíacas',
            data: datasetByYear["all"],
            backgroundColor: '#009688',
            borderColor: '#009688'
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true,
                title: {
                    display: true,
                }
            }
        },
        plugins: {
            title: {
                display: true,
            },
            tooltip: {
                callbacks: {
                    label: ctx => `${ctx.parsed.y}%`
                }
            }
        }
    }
});

// Filtro por edad
const ageFilterSelect = document.getElementById('ageFilter');

function updateChartByAge() {
    const selectedAge = ageFilterSelect.value;

    // Actualiza todos los gráficos
    chart.data.datasets[0].data = datasetByAge[selectedAge];
    chart2.data.datasets[0].data = datasetByGender[selectedAge];
    chart3.data.datasets[0].data = datasetByYear[selectedAge];

    // Refresca los gráficos
    chart.update();
    chart2.update();
    chart3.update();
}

// Event listener
ageFilterSelect.addEventListener('change', updateChartByAge);

