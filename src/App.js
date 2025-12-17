import {useState} from "react";
import "./App.css";
import terminator from './img/terminator.png';
import predator1 from './img/predator1.png';
import predator2 from './img/predator2.png';
import zorro from './img/zorro.png';
import silence from './img/silence.png';
import mission1 from './img/mission1.png';
import mission2 from './img/mission2.png';
import rocky from './img/rocky.png';
import rambo1 from './img/rambo1.png';
import rambo2 from './img/rambo2.png';
import bastards from './img/bastards.png';
import fury from './img/fury.png';
import father from './img/father.png';
import legends from './img/legends.png';
import babylon from './img/babylon.png';
import monkeys from './img/monkeys.png';

export default function App() {
    const actors = [
        {
            id: 1,
            name: "Arnold Schwarzenegger",
            born: 1947,
            country: "Austria",
            movies: [
                {title: 'Terminator', image: terminator, year: '1992', description:'T1 terminator komt uit de toekomst om John Connor van het verzet om te brengen. Echter dat loopt niet van een leien dakje... uiteindelijk moet de cyborg het onderspit delven.'},
                {title: 'Predator 1', image: predator1, year: '1987', description:"Om de zoveel jaren komt een wezen van een andere planeet naar de aarde om jacht te maken op mensen en hun scalpen als trofee te verzamelen. De mysterieuze gast is hoogtechnologisch bewapend en uitgerust en kan zich o.a. onzichtbaar maken. Zo weet het zich optimaal te verschansen in de jungle en zijn slachtoffers te verrassen en overweldigen. Eén voor één sterven de leden van een groep commando's maar uiteindelijk weet Dudge, de leider van de groep, het wezen te slim af te zijn en te doden. De buitenaardse laat zijn ruimteschip, dat ergens in de jungle was verstopt, ontploffen om de geheimen van zijn buitenaardse beschaving niet prijs te geven. "},
                {title: 'Predator 2', image: predator2, year: '1990', description:"De jager uit de ruimte is terug!. Ditmaal is zijn jachterrein het door drugsbendes geteisterde LA. Ze zijn echter geen partij voor het wezen met zij hoogtechnologische wapens. Dat ondervindt ook King Willie van het regerende kartel die wel de strijd durft aan te gaan. Op het einde is het wezen tevreden over zijn verzamelde trofeëen van menselijke scalps en vertrekt huiswaarts. Dan blijkt dat er een ruimteschip onder de grond verstopt zit. De politiecomissaris krijgt een long rifle uit de 17de eeuw, een bewijs dat de ruimtewezens al honderden jaren op aarde komen jagen."}
            ],
            bio: "Na een succesvolle sportcarrière werd hij een gevierd Hollywood acteur. Speelde in menig kaskraker. Werd gouverneur van de staat Californië"
        },
        {
            id: 2,
            name: "Tom cruise",
            born: 1962,
            country: "USA",
            movies: [
                {title: 'Mission Impossible 1', image : mission1, year: '1996', description : "Jim Phelps en zijn elite-team bereiden in Praag een minutieus plan voor om een computerdiskette met de identiteit van de Amerikaanse spionnen uit de handen van de vijand te houden. Het team, bestaande uit Ethan Hunt, Phelps' mooie vrouw Claire, Sarah Davies en een elektronische expert, weet dat een diefstal gepland is op een ambassade-gala in Kiev."},
                {title: 'Mission Impossible 2', image : mission2, year: '2000', description : "Agent Ethan neemt het op tegen zijn vroegere wapenbroeder Sean Ambrose, een man die alles van hem heeft geleerd, maar nu zijn aartsvijand is geworden. Beide mannen azen op een genetisch gemanipuleerd virus, 'Chimera' genaamd. In minder dan één etmaal kan het een hele stad ombrengen. Ambrose heeft het antidotum bij de uitvinder gestolen en heeft dus al een eerste punt gescoord. Er rest hem alleen nog de hand te leggen op de dodelijke stam, die wordt geteeld in een ultrageheim laboratorium in Sidney, om één van 's werelds rijkste en gevaarlijkste mensen te worden. Om Ambrose te kortwieken doet Ethan een beroep op de ex van de misdadiger, Nyah Hall, een beeldschone dievegge..."}
            ],
            bio: "Afkomstig uit Syracuse, New York. Begon zijn carrière in de jaren 80. Is naast acteur ook producer. Heeft lange staat van dienst - leeftijd schijnt geen vat op hem te hebben - , is drie keer getrouwd en heeft evenveel kinderen."
        },
        {
            id: 3,
            name: "Anthony Hopkins",
            born: 1937,
            country: "Wales",
            movies: [
                {title: 'Silence of the Lambs', image : silence, year: '1990', description: "Clarice Starling, een jonge FBI-agente, wordt op een zaak van een psychopatische seriemoordenaar gezet. Om een beter inzicht te krijgen in de zieke geest van de moordenaar besluit ze met een andere psychopaat, Dr. Hannibal \"The Cannibal\" Lecter, te gaan praten. FBI-agent Jack Crawford denkt dat de gevangen Lecter de antwoorden heeft op de vragen omtrent de moorden."},
                {title: 'Legends of the Fall', image: legends, year: '1994', description:"Nadat zijn vrouw hem in de steek gelaten heeft, blijft kolonel Ludlow, een oud cavalerieofficier, alleen achter in zijn afgelegen huis in Montana om zijn drie zonen op te voeden. Alfred, de oudste, is de meest redelijke. Hij heeft gevoel voor zaken en politiek. De omstuimige Samuel staat altijd klaar om zich te engageren voor onverdedigbare politieke zaken. De kolonel koestert een bijzondere affectie voor Tristan, die zijn sympathieën voor de indianen deelt. Na zijn universiteitsstudies keert Samuel terug met een verloofde, Susannah. Verrukt door de aanwezigheid van een vrouw onder hun dak sloven de vier mannen zich uit om haar te leren paardrijden en schieten. Al snel klikt het bijzonder goed tussen Susannah en Tristan. Dan breekt de Eerste Wereldoorlog uit en Samuel vertrekt om aan de zijde van de Canadezen te vechten..."},
                {title: 'The Father', image:father, year: '2020', description : "Anthony wordt zichtbaar een dagje ouder, maar weigert alle hulp van zijn dochter Anne. Terwijl hij zijn omgeving en zijn veranderende gezondheid een plaats probeert te geven, begint hij zijn naasten in twijfel te trekken. Maar ook zijn geestelijke gezondheid en zelfs de reële wereld worden overpeinsd."}
            ],
            bio: "Eén van de grootste Britse acteurs ooit. Studeerde aan de Royal Welsh College of Music & Drama en werd opgemerkt door Laurence Olivier. Ontving voor zijn televisie werk de British Television Award for Best Actor. Hij won ook o.a. twee prime Time Emmy awards."
        },
        {
            id: 4,
            name: "Antonio Banderas",
            born: 1960,
            country: "Spain",
            movies: [
                {title: 'The Legend of Zorro', image: zorro, year: '1995', description : "Nadat hij heeft geholpen om van Californië de 31ste staat van Amerika te maken, zal Zorro zich moeten houden aan de belofte die hij aan zijn vrouw Elena deed: hij moet zijn geheime identiteit opgeven en een normaal leven leiden als Alejandro de la Vega. Zijn twijfel lijkt de twee uit elkaar te drijven. Hun zoontje Joaquin is inmiddels tien jaar oud en weet niets van zijn vaders dubbelleven. Tegelijkertijd worden er nieuwe plannen gesmeed door dezelfde boosdoeners die Californië buiten de VS wilden houden. Ze dreigen een eeuwenoud gevaar te ontketenen dat de loop van de geschiedenis voor altijd zou kunnen veranderen. Alleen Zorro kan hen stoppen."}
            ],
            bio: "Geboren in Malaga in het Zuiden van Spanje. speelde o.a. samen met Salma Hayek. Stak nooit zijn voorliefde voor theater onder stoelen of banken. Lust de Andalusische keuken."
        },
        {
            id: 5,
            name: "Brad Pitt",
            born: 1963,
            country: "USA",
            movies: [
                {title: '12 Monkeys', year: '1995',image:monkeys, description:"De show volgt de reis van een tijdreiziger, Cole, vanuit een postapocalyptische toekomst. Cole arriveert in de huidige tijd via een gevaarlijke en ongeteste manier van tijdreizen, met de missie om de bron van een dodelijke plaag uit te roeien dat uiteindelijk 93.6% van de mensheid zal doen inkrimpen. Zal het Cole lukken om het lot van de mensheid te redden, of ligt het lot van de mensheid vast? Dit alles vindt plaats in de toekomstravage van 2043 en van vandaag.\n" +
                        "\n"},
                {title: 'Babylon', year: '2022', image: babylon,description:"Hollywood, de jaren 20. De industrie ondergaat de transitie van zwijgende films naar films met gesproken tekst. 'Babylon' volgt de opkomst en ondergang van enkele personen, waaronder Nellie LaRoy en Jack Conrad, tijdens een tijdperk van ongebreidelde decadentie en verdorvenheid in deze industrie."},
                {title: 'Inglorious Bastards', image : bastards ,year: '2009', description: "In het door Duitsers bezette Frankrijk is Shosanna Dreyfus getuige van de brute moord op haar familie, onder leiding van nazi-kolonel Hans Landa. Ze weet maar net te ontsnappen en vlucht naar Parijs, waar ze een nieuwe identiteit aanneemt en een filmtheater gaat runnen. Ondertussen, ergens anders in Frankrijk, neemt een joodse groep soldaten, onder leiding van luitenant Aldo Raine, wraak op de nazi's."},
                {title: 'Fury', year: '2014', image : fury ,description: "'Fury' volgt de door de wol geverfde Wardaddy aan het einde van de Tweede Wereldoorlog. Hij heeft de leiding over een vijfkoppige tank-crew die een levensgevaarlijke missie in vijandelijk gebied dient uit te voeren. Ze zijn in elk opzicht in de minderheid, maar Wardaddy en zijn mannen doen er alles aan om de kern van nazi-Duitsland binnen te dringen."}
            ],
            bio: "Heeft nog een broer, Doug Pitt. Was getrouwd met zowel Jennifer Anniston als Angelina Jolie. Wordt alom geprezen omwille van zijn veelzijdigheid. Lijdt aan de ziekte Prosopagnosia (slechtziendheid)."
        },
        {
            id: 6,
            name: "Sylvester Stallone",
            born: 1946,
            country: "USA",
            movies: [
                {title: 'Rocky', image : rocky, year: '1982', description:"Rocky Balboa is een tweederangs bokser uit Philadelphia. Hij is een mislukking: hij woont in een afgedankt appartement en als bijbaantje is hij een inner van schulden. Ook probeert hij indruk te maken op de ietwat verlegen Adrian, zijn grote liefde. Dan krijgt Rocky de kans van zijn leven als hij door een publiciteitsstunt mag vechten tegen de wereldkampioen, Apollo Creed, om de wereldtitel. Rocky is vastberaden om het 15 rondes vol te houden, niet alleen voor zijn zelfvertrouwen, maar ook zodat hij kan bewijzen dat hij niet een of andere schooier van de straat is."},
                {title: 'Rambo I First Blood', image : rambo1, year: '1985', description : "Ex-commando en oorlogsveteraan John Rambo gaat naar een klein stadje toe om een oude vriend van hem op te zoeken. Hij komt in confrontatie met de sheriff van de stad, en wordt zonder reden door hem gearresteerd. Op het politiebureau krijgt John traumatische terugblikken van de oorlog in Vietnam; hij raakt door het dolle heen en ontsnapt, waarna er een oorlog begint van 200 man tegen de levende moordmachine."},
                {title: 'Rambo II', year: '1987', image: rambo2, description:"Ex-Green Beret en Vietnamveteraan John Rambo zit inmiddels al drie jaar vast in een kamp waar hij zware arbeid moet verrichten als straf voor de gebeurtenissen uit 'First Blood'. Zijn voormalige kolonel Trautman komt hem opzoeken met een aanbod: of nog vijf jaar zware arbeid, of een missie in Vietnam om een aantal Amerikaanse krijgsgevangenen te lokaliseren. John kiest voor het tweede. Hij komt onder commando te staan van Murdock, een man die niet het beste met John voorheeft..."}
            ],
            bio: "Zoon van een Italiaanse vader en en een Amerikaanse moeder van Frans-Joodse afkomst. Bij zijn geboorte traden complicaties op, waardoor een gedeelte van Stallones lippen, tong en kin verlamd raakten. Hier hield hij een typerende spraak aan over, die vaak wordt geïmiteerd."
        }
    ];

    const [selectedActor, setSelectedActor] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);

    return (
        <div className="actor-grid">
            {actors.map((actor) => (
                <div key={actor.id} className="actor-card" onClick={() => setSelectedActor(actor)}>
                    <h3>{actor.name}</h3>

                    <ul>
                        {actor.movies.map((movie, index) => (
                            <li key={index} onClick={(e) => {
                                e.stopPropagation(); // prevent actor modal from opening
                                setSelectedMovie(movie);
                            }}
                                className="movie-item"
                            >
                                {movie.title}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}

            <ActorModal
                player={selectedActor}
                onClose={() => setSelectedActor(null)}
            />

            <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)}
            />
        </div>
    );
}

function ActorModal({player, onClose}) {
    if (!player) return null;

    return (<div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={onClose}>X</button>
            <h2>{player.name}</h2>
            <p><strong>Land:</strong> {player.country}</p>
            <p><strong>Geboren:</strong> {player.born}</p>
            <p>{player.bio}</p>
        </div>
    </div>);
}

function MovieModal({movie, onClose}) {
    if (!movie) return null;

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>X</button>
                <h2>{movie.title}</h2>
                <img src={movie.image} alt={movie.title}/>
                <p><strong>Jaar:</strong> {movie.year}</p>
                <p><strong>Plot:<br/></strong> {movie.description}</p>
            </div>
        </div>);
}
