'use client'

export default function ContactForm() {
  return (
    <form className="kontakt-form" data-reveal onSubmit={(e) => e.preventDefault()}>
      <div className="form-field">
        <label className="form-label" htmlFor="name">Jméno a příjmení</label>
        <input className="form-input" type="text" id="name" name="name" placeholder="Jan Novák" />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="phone">Telefon nebo e-mail</label>
        <input className="form-input" type="text" id="phone" name="phone" placeholder="+420 777 000 000" />
      </div>
      <div className="form-field">
        <label className="form-label" htmlFor="msg">Popis projektu</label>
        <textarea
          className="form-textarea"
          id="msg"
          name="msg"
          placeholder="Řekněte nám o svém projektu — co, kde, v jakém rozsahu…"
        />
      </div>
      <div className="form-submit">
        <button type="submit" className="btn btn-dark">Odeslat poptávku</button>
        <span className="form-note">Odpovídáme do 24 hodin</span>
      </div>
    </form>
  )
}
