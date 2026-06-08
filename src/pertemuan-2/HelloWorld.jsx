export default function HelloWorld() {
    const propsUserCard = {
        nama: "Arka Ibrahim",
        nim: "2455301100",
        tanggal: "2026-03-31"
    }
    return (
        <div>
            <h1>Hello World</h1>
            <p>Selamat Belajar ReactJs</p>
            <GreetingBinjai/>
            <QuoteText/>
            <img src="img/download (4).jpg" alt="logo" />
            <UserCard nama="Puja Erista"
            nim="2455301152"
            tanggal={new Date().toLocaleDateString()}/>
            <img src="img/download (5).jpg" alt="logo" />
            <UserCard {...propsUserCard} />
        </div>
    )
}


function GreetingBinjai() {
    return (
        <small>Salam dari Binjai</small>
    )
}  


function QuoteText() {
    const text = "Belajar ReactJs itu menyenangkan";
    const text2 = "Belajar ReactJs itu mudah";
    return (
        <div>
            <hr />
            <p>{text.toLowerCase}</p>
            <p>{text2.toLowerCase}</p>
        </div>
    )
}


function UserCard(props) {
    return (
        <div>
            <hr />
            <h3>Nama: {props.nama}</h3>
            <p>NIM: {props.nim}</p>
            <p>Tanggal: {props.tanggal}</p>
        </div>
    )
}
