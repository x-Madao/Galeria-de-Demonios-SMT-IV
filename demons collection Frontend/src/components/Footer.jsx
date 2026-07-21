import {useTranslation} from 'react-i18next'

function Footer(){
    const { t } = useTranslation();
    return (
        <div className="footer">
            <footer>
                <b>{t("footer.hecho-por")} Nicolas Cao - 2026</b>
            </footer>
        </div>
    )
}

export default Footer