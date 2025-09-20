document.addEventListener('DOMContentLoaded', function() {
    const districts = document.querySelectorAll('.district');
    const districtInfo = document.getElementById('districtInfo');

    // District information
    const districtData = {
        'sahibganj': {
            name: 'Sahibganj',
            desc: 'Located in the northeastern part of Jharkhand, known for its hills and rivers.'
        },
        'godda': {
            name: 'Godda',
            desc: 'Known for its thermal power plant and agricultural production.'
        },
        'pakur': {
            name: 'Pakur',
            desc: 'Famous for black stone mining and natural scenery.'
        },
        'dumka': {
            name: 'Dumka',
            desc: 'Scenic district with beautiful forests and the Mayurakshi River.'
        },
        'deoghar': {
            name: 'Deoghar',
            desc: 'An important Hindu pilgrimage site with the Baidyanath Temple.'
        },
        'jamtara': {
            name: 'Jamtara',
            desc: 'Known for its agricultural production and natural beauty.'
        },
        'giridih': {
            name: 'Giridih',
            desc: 'Known for its scenic beauty and hills, including Parasnath Hill.'
        },
        'koderma': {
            name: 'Koderma',
            desc: 'Famous for mica mining and often called Mica Capital of India.'
        },
        'hazaribagh': {
            name: 'Hazaribagh',
            desc: 'Famous for Hazaribagh National Park and its beautiful landscapes.'
        },
        'chatra': {
            name: 'Chatra',
            desc: 'Known for its historical significance and natural beauty.'
        },
        'palamu': {
            name: 'Palamu',
            desc: 'Famous for Palamu Tiger Reserve and historic forts.'
        },
        'garhwa': {
            name: 'Garhwa',
            desc: 'Known for its rich cultural heritage and natural resources.'
        },
        'latehar': {
            name: 'Latehar',
            desc: 'Famous for its forests, waterfalls and tribal culture.'
        },
        'lohardaga': {
            name: 'Lohardaga',
            desc: 'Famous for its scenic beauty and tribal communities.'
        },
        'ranchi': {
            name: 'Ranchi',
            desc: 'Capital city of Jharkhand, known for its waterfalls and greenery.'
        },
        'khunti': {
            name: 'Khunti',
            desc: 'Known as the birthplace of Birsa Munda and tribal culture.'
        },
        'gumla': {
            name: 'Gumla',
            desc: 'Known for its hilly terrain and rich tribal culture.'
        },
        'simdega': {
            name: 'Simdega',
            desc: 'Famous for its forests and diverse tribal population.'
        },
        'west-singhbhum': {
            name: 'West Singhbhum',
            desc: 'Known for its dense forests and tribal culture.'
        },
        'saraikela': {
            name: 'Saraikela',
            desc: 'Famous for its traditional dance form Chhau and palaces.'
        },
        'east-singhbhum': {
            name: 'East Singhbhum',
            desc: 'Rich in mineral resources and home to Jamshedpur city.'
        },
        'ramgarh': {
            name: 'Ramgarh',
            desc: 'Famous for its industrial areas and natural resources.'
        },
        'bokaro': {
            name: 'Bokaro',
            desc: 'Known for one of the largest steel plants in India.'
        },
        'dhanbad': {
            name: 'Dhanbad',
            desc: 'Famous for coal mining and often called the Coal Capital of India.'
        }
    };

    // Add event listeners to each district
    districts.forEach(district => {
        const districtId = district.id;

        district.addEventListener('mouseover', function(e) {
            const name = districtData[districtId].name;
            const desc = districtData[districtId].desc;

            // Update and show district info
            districtInfo.innerHTML = `<h3>${name}</h3><p>${desc}</p>`;
            districtInfo.style.left = (e.pageX + 15) + 'px';
            districtInfo.style.top = (e.pageY + 15) + 'px';
            districtInfo.style.opacity = '1';

            // Highlight the district
            district.classList.add('district-highlight');
        });

        district.addEventListener('mouseout', function() {
            // Hide district info
            districtInfo.style.opacity = '0';

            // Remove highlight
            district.classList.remove('district-highlight');
        });

        district.addEventListener('click', function() {
            const districtName = districtData[districtId].name;
            // Open Google Maps with the district name
            window.open(`https://www.google.com/maps/search/?api=1&query=${districtName}+Jharkhand+India`, '_blank');
        });

        district.addEventListener('mousemove', function(e) {
            // Move the info box with the cursor
            districtInfo.style.left = (e.pageX + 15) + 'px';
            districtInfo.style.top = (e.pageY + 15) + 'px';
        });
    });
});