import { church, giving } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { Placeholder } from "./Placeholder";

export function Give() {
  return (
    <section className="give">
      <div className="wrap">
        <div className="give-intro">
          <h2>Three ways to give</h2>
          <p>{giving.intro}</p>
        </div>
        <ul className="cards">
          <li className="card reveal">
            <h3>Benevity</h3>
            <p className="who">If your workplace offers Benevity giving</p>
            <p>Sign in to your workplace giving account and search for our charity number. Your employer may match your gift.</p>
            <p className="number"><span>Our registered charity number</span>{church.charityNumber}</p>
            <a className="button navy" href={giving.benevity} target="_blank" rel="noopener">Give through Benevity</a>
          </li>
          <li className="card reveal">
            <h3>CanadaHelps</h3>
            <p className="who">Online, from Canada or abroad</p>
            <p>Give securely online through CanadaHelps, a Canadian charity that handles donations for registered charities like ours.</p>
            <a className="button navy" href={giving.canadaHelps} target="_blank" rel="noopener">Give through CanadaHelps</a>
          </li>
          <li className="card reveal">
            <h3>Interac e-Transfer</h3>
            <p className="who">From a Canadian bank account</p>
            <p>Send your gift from your banking app to this address. Add your name and mailing address in the message.</p>
            <p className="number">{giving.etransfer.email}</p>
            {giving.etransfer.placeholder && <Placeholder>giving email address</Placeholder>}
            <CopyButton value={giving.etransfer.email} />
          </li>
        </ul>
      </div>
    </section>
  );
}
