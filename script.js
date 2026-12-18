
const members = {
    Khiaa: {
        nama: "Nida fakhiatun nisa",
        panggilan: "Khiaa",
        lahir: "19 April 2009",
        jabatan: "Sekertaris",
        sifat: "Ceria"
    },

    Wafiq: {
        nama: "Wafiq taufiqka aliyya",
        panggilan: "Wafiq",
        lahir: "23 Oktober 2009",
        jabatan: "Wakil",
        sifat: "Baik Hati"
    },

    Kiara: {
        nama: "Kiara assyiva novyanto",
        panggilan: "Kiara",
        lahir: "29 Juni 2010",
        jabatan: "Member",
        sifat: "Perhatian"
    },

    Safina: {
        nama: "Safina aini sholichah",
        panggilan: "Safina",
        lahir: "3 Maret 2010",
        jabatan: "Ketua",
        sifat: "Penyabar"
    },

    Elena: {
        nama: "Elena azka nazha",
        panggilan: "Elena",
        lahir: "12 Mei 2009",
        jabatan: "Member",
        sifat: "Jujur"
    },

    Chintya: {
        nama: "Chintya ghaitsaa maitsaa",
        panggilan: "Chintya",
        lahir: "9 Februari 2010",
        jabatan: "Bendahara",
        sifat: "Tangguh"
    },

    Lya: {
        nama: "Zulyana",
        panggilan: "Lya",
        lahir: "29 Juni 2010",
        jabatan: "Member",
        sifat: "Cerdik"
    },

    Dinda: {
        nama: "Adinda nur rohmah",
        panggilan: "Dinda",
        lahir: "25 April 2009",
        jabatan: "Member",
        sifat: "Pintar"
    },

    Rahma: {
        nama: "Rahma aulia safitri",
        panggilan: "Rahma",
        lahir: "1 Desember 2009",
        jabatan: "Bendahara",
        sifat: "Soft Spoken"
    }
};

function showBio(name) {
    const member = members[name];

    document.getElementById("bioName").textContent = name;

    document.getElementById("bioDetails").innerHTML = `
        <p><b>Nama lengkap:</b> ${member.nama}</p>
        <p><b>Nama panggilan:</b> ${member.panggilan}</p>
        <p><b>Tanggal lahir:</b> ${member.lahir}</p>
        <p><b>Jabatan:</b> ${member.jabatan}</p>
        <p><b>Sifat:</b> ${member.sifat}</p>
    `;

    document.getElementById("popup").style.display = "flex";
}

function closeBio() {
    document.getElementById("popup").style.display = "none";
}