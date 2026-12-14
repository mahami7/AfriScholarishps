import { LanguageCode } from '../i18n/translations';
import { GuideArticle, ScholarshipItem } from '../types/scholarship';

type ScholarshipOverride = Partial<
  Pick<
    ScholarshipItem,
    | 'title'
    | 'provider'
    | 'hostCountry'
    | 'stipendDisplay'
    | 'deadlineLabel'
    | 'fieldsOfStudy'
    | 'summary'
    | 'benefits'
    | 'eligibilityCriteria'
    | 'requiredDocuments'
    | 'applicationSteps'
  >
>;

type GuideOverride = Partial<
  Pick<GuideArticle, 'title' | 'readTime' | 'topic' | 'summary' | 'keyTakeaways'>
>;

const SCHOLARSHIP_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Record<string, ScholarshipOverride>
> = {
  fr: {
    'mastercard-foundation-scholars': {
      title: 'Programme de bourses Mastercard Foundation (Rentrée 2027/2028)',
      provider: 'Fondation Mastercard & Universités partenaires',
      hostCountry: 'Royaume-Uni, Canada, USA & Afrique',
      stipendDisplay: 'Scolarité + Allocation complète',
      deadlineLabel: '31 janv. 2027',
      fieldsOfStudy: ['STEM', 'Politiques publiques', 'Agriculture', 'Gestion', 'Climat'],
      summary:
        'Bourse complète destinée aux jeunes Africains talentueux engagés dans la transformation économique et sociale du continent.',
      benefits: [
        '100 % des frais de scolarité et droits universitaires pris en charge',
        'Allocation mensuelle de subsistance, logement universitaire et repas',
        'Billets d’avion aller-retour, frais de visa et subvention d’ordinateur portable',
        'Accompagnement au leadership, stages rémunérés et mentorat alumni',
      ],
      eligibilityCriteria: [
        'Citoyen et résident d’un pays d’Afrique subsaharienne (réfugiés et déplacés fortement encouragés)',
        'Excellent dossier académique attestant d’un besoin financier et d’un engagement communautaire',
        'Candidature directe via une université partenaire (Édimbourg, Oxford, McGill, UC Berkeley, Makerere, KNUST, UCT)',
        'Engagement à contribuer au développement de l’Afrique après l’obtention du diplôme',
      ],
      requiredDocuments: [
        'Relevés de notes officiels et diplômes certifiés',
        'Deux lettres de recommandation académique ou communautaire',
        'Lettre de motivation sur le leadership et l’impact en Afrique',
        'Carte d’identité nationale ou passeport valide',
        'Attestation d’enseignement en anglais (MOI) ou IELTS selon l’université',
      ],
      applicationSteps: [
        'Choisissez une université partenaire Mastercard Foundation correspondant à votre niveau.',
        'Soumettez votre dossier d’admission avant la date limite du programme de bourse.',
        'Remplissez le formulaire complémentaire financier et de leadership Mastercard.',
        'Téléversez vos relevés certifiés, références et essais d’impact.',
        'Passez l’entretien virtuel si vous êtes présélectionné entre février et avril.',
      ],
    },
    'daad-epos-germany': {
      title: 'Bourses DAAD EPOS pour le développement durable',
      provider: 'Office allemand d’échanges universitaires (DAAD)',
      hostCountry: 'Allemagne',
      stipendDisplay: '992 €/mois (Master) · 1 300 € (Doctorat)',
      deadlineLabel: '31 août 2027',
      fieldsOfStudy: ['Ingénierie', 'Santé publique', 'Économie', 'Énergies renouvelables', 'Urbanisme'],
      summary:
        'Programme financé par l’Allemagne formant de jeunes cadres et diplômés africains aux filières du développement durable.',
      benefits: [
        'Allocation mensuelle de 992 € en Master ou 1 300 € en Doctorat',
        'Exonération totale des frais de scolarité en Allemagne',
        'Assurance maladie, accident et responsabilité civile incluse',
        'Indemnité de voyage international et cours d’allemand préparatoire de 2 mois',
      ],
      eligibilityCriteria: [
        'Licence / Bachelor obtenu il y a moins de 6 ans avec d’excellents résultats',
        'Minimum 2 ans d’expérience professionnelle pertinente après le diplôme',
        'Ressortissant d’un pays africain en développement',
        'Maîtrise de l’anglais (IELTS/TOEFL ou attestation universitaire MOI pour les cursus anglophones)',
      ],
      requiredDocuments: [
        'Formulaire DAAD signé et CV au format Europass',
        'Lettre de motivation signée à la main (max. 2 pages pour 1 à 3 cursus EPOS)',
        'Attestations de travail officielles confirmant 2+ ans d’expérience',
        'Diplômes universitaires et relevés de notes certifiés',
        'Lettre de recommandation professionnelle ou académique sur papier à en-tête',
      ],
      applicationSteps: [
        'Consultez la brochure officielle DAAD EPOS et sélectionnez jusqu’à 3 programmes.',
        'Préparez un CV Europass et une lettre de motivation unique justifiant vos choix.',
        'Obtenez des attestations d’emploi cachetées auprès de vos employeurs.',
        'Déposez votre dossier directement sur le portail de l’université allemande choisie.',
        'Attendez la présélection universitaire puis la confirmation du comité DAAD.',
      ],
    },
    'chevening-uk-africa': {
      title: 'Bourses Chevening du gouvernement britannique',
      provider: 'Ministère britannique des Affaires étrangères (FCDO)',
      hostCountry: 'Royaume-Uni',
      stipendDisplay: '1 347 £ – 1 652 £ / mois',
      deadlineLabel: '02 nov. 2027',
      fieldsOfStudy: ['Droit', 'Gouvernance', 'Science des données', 'Finance', 'Climat', 'Médias'],
      summary:
        'Bourse phare d’un an en Master permettant aux futurs leaders africains d’étudier dans plus de 150 universités britanniques.',
      benefits: [
        'Prise en charge à 100 % des frais de scolarité au Royaume-Uni',
        'Allocation mensuelle de vie (1 347 £ hors Londres, 1 652 £ à Londres)',
        'Billet d’avion aller-retour et indemnités d’installation et de départ',
        'Frais de visa étudiant britannique et remboursement du test médical TB',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays africain éligible avec engagement de retour pendant 2 ans après les études',
        'Diplôme de Licence donnant accès à un Master britannique',
        'Au moins 2 ans (2 800 heures) d’expérience professionnelle ou bénévole cumulée',
        'Aucun test d’anglais requis lors du dépôt Chevening (exigé plus tard par l’université)',
      ],
      requiredDocuments: [
        'Quatre essais Chevening (Leadership, Réseau, Études au RU, Projet professionnel)',
        'Trois choix de Masters au Royaume-Uni (offre inconditionnelle requise en juillet)',
        'Deux lettres de recommandation confidentielles',
        'Passeport valide et relevés de notes universitaires',
      ],
      applicationSteps: [
        'Vérifiez le seuil des 2 800 heures d’expérience via le calculateur Chevening.',
        'Sélectionnez trois Masters britanniques et postulez séparément aux universités.',
        'Rédigez vos 4 essais de 500 mots reliant votre impact africain au cursus visé.',
        'Soumettez le dossier en ligne avant la clôture de novembre.',
        'En cas de présélection, passez l’entretien à l’ambassade britannique ou en ligne.',
      ],
    },
    'erasmus-mundus-emjmd': {
      title: 'Masters conjoints Erasmus Mundus (EMJMD)',
      provider: 'Commission européenne & Consortiums universitaires',
      hostCountry: 'Plusieurs pays de l’UE',
      stipendDisplay: '1 400 €/mois (24 mois)',
      deadlineLabel: '22 janv. 2027',
      fieldsOfStudy: ['Informatique', 'Environnement', 'Santé publique', 'Robotique', 'Économie'],
      summary:
        'Étudiez dans deux à quatre universités européennes au sein d’un seul Master conjoint avec bourse mensuelle de 1 400 €.',
      benefits: [
        'Allocation mensuelle de 1 400 € pendant 12 à 24 mois',
        'Exonération complète des frais de scolarité dans toutes les universités du consortium',
        'Assurance médicale et voyage européenne complète',
        'Diplôme conjoint ou multiple reconnu dans toute l’Europe',
      ],
      eligibilityCriteria: [
        'Ouvert aux titulaires de Licence des 54 pays africains',
        'Étudiants en dernière année acceptés avec relevés provisoires',
        'Aucune limite d’âge et expérience professionnelle non obligatoire',
        'De nombreux consortiums acceptent une attestation d’enseignement en anglais (MOI)',
      ],
      requiredDocuments: [
        'Diplôme officiel et relevés de notes certifiés',
        'Copie du passeport et justificatif de résidence',
        'Deux lettres de recommandation et lettre de motivation',
        'Preuve de niveau d’anglais (IELTS, TOEFL ou attestation MOI selon le programme)',
      ],
      applicationSteps: [
        'Parcourez le catalogue officiel EMJMD et choisissez jusqu’à 3 programmes.',
        'Vérifiez la date limite propre à chaque consortium (souvent décembre–février).',
        'Téléversez vos lettres et références sur les portails respectifs.',
        'Passez l’entretien de sélection en ligne avec les coordinateurs.',
      ],
    },
    'pan-african-university-pau': {
      title: 'Bourse complète de l’Université Panafricaine (UPAF / PAU)',
      provider: 'Commission de l’Union Africaine',
      hostCountry: 'Kenya, Nigeria, Cameroun, Algérie',
      stipendDisplay: '750 $ – 1 100 $ / mois',
      deadlineLabel: '15 mars 2027',
      fieldsOfStudy: ['Eau & Énergie', 'Sciences & Innovation', 'Gouvernance', 'Sciences de la Terre'],
      summary:
        'Bourse phare de l’Union Africaine hébergée dans des instituts d’excellence au Kenya, au Cameroun, au Nigeria et en Algérie.',
      benefits: [
        'Frais de scolarité intégralement couverts par la Commission de l’UA',
        'Allocation mensuelle (750 $ en Master, 1 100 $ en Doctorat) pour logement et vie',
        'Billet d’avion aller-retour depuis votre pays d’origine',
        'Subvention de recherche pour le terrain et le mémoire ou la thèse',
      ],
      eligibilityCriteria: [
        'Citoyen d’un État membre de l’Union Africaine (ou diaspora africaine)',
        'Âge max : 30 ans (H) / 35 ans (F) en Master ; 35 / 40 ans en Doctorat',
        'Mention Bien / Second Class Upper minimum pour le Master',
        'Sans IELTS requis ; maîtrise du français ou de l’anglais',
      ],
      requiredDocuments: [
        'Copies certifiées des diplômes et relevés de notes',
        'Passeport ou carte nationale d’identité',
        'Photo d’identité récente en couleur',
        'Trois lettres de recommandation (académiques et professionnelles)',
        'Note conceptuelle de recherche (3 à 5 pages pour le Doctorat)',
      ],
      applicationSteps: [
        'Identifiez l’institut PAU adapté (PAUSTI Kenya, PAULESI Nigeria, PAUGHSS Cameroun, PAUWES Algérie).',
        'Créez votre compte sur le portail officiel d’admission AU-PAU.',
        'Soumettez vos relevés certifiés, passeport et recommandations.',
        'Passez le test ou l’entretien en ligne si votre dossier est retenu.',
      ],
    },
    'commonwealth-shared-uk': {
      title: 'Bourses Commonwealth Shared pour l’Afrique',
      provider: 'Commonwealth Scholarship Commission (CSC)',
      hostCountry: 'Royaume-Uni',
      stipendDisplay: '1 378 £ – 1 690 £ / mois',
      deadlineLabel: '05 févr. 2027',
      fieldsOfStudy: ['Climat', 'Systèmes de santé', 'Éducation', 'Ingénierie', 'Sécurité alimentaire'],
      summary:
        'Bourse cofinancée par les universités britanniques et la CSC pour les étudiants d’Afrique du Commonwealth sans ressources financières.',
      benefits: [
        '100 % des frais de scolarité de Master au Royaume-Uni',
        'Allocation mensuelle (1 378 £ standard ; 1 690 £ à Londres) et prime d’hiver',
        'Billet d’avion aller-retour entre votre pays et le Royaume-Uni',
        'Indemnité de mémoire et de déplacements académiques',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays africain du Commonwealth (Cameroun, Nigeria, Ghana, Kenya, Ouganda, Afrique du Sud, Rwanda, etc.)',
        'Licence avec mention Bien / Upper Second-Class (2:1) minimum',
        'Ne pas avoir étudié ou travaillé plus d’un an dans un pays à revenu élevé',
        'Démontrer le besoin financier pour étudier au Royaume-Uni',
      ],
      requiredDocuments: [
        'Dossier sur le portail central CSC',
        'Demande d’admission distincte auprès de l’université britannique participante',
        'Quatre essais sur l’impact au développement',
        'Deux références et relevés certifiés',
      ],
      applicationSteps: [
        'Consultez la liste annuelle des Masters éligibles aux Shared Scholarships.',
        'Soumettez à la fois la candidature universitaire et le formulaire CSC.',
        'Reliez vos essais aux 6 thèmes de développement de la CSC.',
        'Suivez les notifications de nomination universitaire en mars et avril.',
      ],
    },
    'mext-japan-scholarship': {
      title: 'Bourse du gouvernement japonais MEXT (Voie Ambassade)',
      provider: 'Ministère japonais de l’Éducation (MEXT)',
      hostCountry: 'Japon',
      stipendDisplay: '117 000 ¥ – 145 000 ¥ / mois',
      deadlineLabel: '20 mai 2027',
      fieldsOfStudy: ['Robotique', 'IA & Informatique', 'Architecture', 'Biotechnologie', 'Économie'],
      summary:
        'Prestigieuse bourse gouvernementale japonaise accessible via les ambassades du Japon en Afrique pour Licence, Master et Doctorat.',
      benefits: [
        'Exonération totale des frais d’examen, d’inscription et de scolarité',
        'Allocation mensuelle : 117 000 ¥ (Licence), 144 000 ¥ (Master), 145 000 ¥ (Doctorat)',
        'Billet d’avion aller-retour entre votre capitale africaine et le Japon',
        'Six mois de cours intensifs de japonais offerts à l’arrivée',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays africain entretenant des relations diplomatiques avec le Japon',
        'Moins de 25 ans pour la Licence ; moins de 35 ans pour Master / Doctorat',
        'Excellente moyenne académique (équivalent 2,30 / 3,00 minimum sur l’échelle MEXT)',
        'Aucun IELTS exigé à l’ambassade ; cursus en anglais ou en japonais disponibles',
      ],
      requiredDocuments: [
        'Formulaire MEXT et projet d’études ou de recherche',
        'Relevés de notes et diplômes certifiés',
        'Certificat médical sur le formulaire officiel MEXT',
        'Lettre de recommandation du doyen ou directeur de recherche',
      ],
      applicationSteps: [
        'Téléchargez le dossier sur le site de l’Ambassade du Japon de votre pays en avril/mai.',
        'Déposez le dossier papier ou numérique avant la date fixée par votre ambassade.',
        'Passez l’examen écrit et l’entretien à l’ambassade.',
        'Sollicitez des lettres d’acceptation provisoire auprès de 3 universités japonaises.',
      ],
    },
    'turkiye-burslari-africa': {
      title: 'Bourse complète du gouvernement turc (Türkiye Bursları)',
      provider: 'Présidence turque pour les Turcs de l’étranger (YTB)',
      hostCountry: 'Turquie',
      stipendDisplay: '4 500 ₺ – 9 000 ₺ / mois + Logement',
      deadlineLabel: '20 févr. 2027',
      fieldsOfStudy: ['Médecine', 'Génie civil', 'Relations internationales', 'Informatique', 'Commerce'],
      summary:
        'Bourse tout compris couvrant le placement universitaire, la scolarité, le logement, les vols et une année de langue turque.',
      benefits: [
        'Placement universitaire direct et prise en charge à 100 % des frais de scolarité',
        'Résidence universitaire gratuite et allocation mensuelle',
        'Billet d’avion aller-retour et assurance maladie publique',
        'Année préparatoire de langue turque (TÖMER) entièrement financée',
      ],
      eligibilityCriteria: [
        'Ouvert à tous les pays africains (Licence < 21 ans, Master < 30 ans, Doctorat < 35 ans)',
        'Moyenne minimale : 70 % en Licence, 75 % en Master/Doctorat, 90 % en Médecine',
        'Aucun IELTS requis pour les cursus enseignés en turc',
      ],
      requiredDocuments: [
        'Carte d’identité nationale ou passeport',
        'Diplôme et relevés de notes officiels',
        'Lettre d’intention expliquant votre projet d’études',
        'Recommandations et résultats SAT/GRE facultatifs mais valorisés',
      ],
      applicationSteps: [
        'Créez un compte sur le portail TBBS entre le 10 janvier et le 20 février.',
        'Téléversez vos relevés, passeport et attestations d’activités.',
        'Sélectionnez jusqu’à 12 vœux d’universités et départements en Turquie.',
        'Passez l’entretien en présentiel ou en ligne via l’ambassade de Turquie.',
      ],
    },
    'lester-b-pearson-toronto': {
      title: 'Bourse internationale Lester B. Pearson (Université de Toronto)',
      provider: 'Université de Toronto',
      hostCountry: 'Canada',
      stipendDisplay: 'Scolarité + Résidence (4 ans)',
      deadlineLabel: '15 janv. 2027',
      fieldsOfStudy: ['Informatique', 'Ingénierie', 'Sciences de la vie', 'Commerce', 'Architecture'],
      summary:
        'Plus haute distinction de premier cycle à Toronto récompensant les lycéens internationaux exceptionnels nommés par leur établissement.',
      benefits: [
        'Frais de scolarité internationaux complets pendant 4 années de Bachelor',
        'Hébergement en résidence universitaire, plan de repas et frais annexes',
        'Allocation annuelle pour manuels et matériel d’études',
      ],
      eligibilityCriteria: [
        'Élève en dernière année de lycée (Baccalauréat, WAEC, KCSE, IB, A-Levels)',
        'Nomination officielle par le conseiller d’orientation ou proviseur du lycée',
        'Excellence académique et leadership scolaire ou communautaire démontré',
      ],
      requiredDocuments: [
        'Formulaire de nomination par le lycée',
        'Demande d’admission OUAC à l’Université de Toronto',
        'Relevés scolaires officiels et notes prévisionnelles',
        'Essais personnels de la bourse Pearson',
      ],
      applicationSteps: [
        'Demandez à votre lycée de vous nommer officiellement en novembre/décembre.',
        'Soumettez votre demande d’admission OUAC à l’Université de Toronto.',
        'Complétez le dossier de bourse Pearson en ligne avant la mi-janvier.',
      ],
    },
    'australia-awards-africa': {
      title: 'Bourses Australia Awards Africa (Master & Formations courtes)',
      provider: 'Ministère australien des Affaires étrangères (DFAT)',
      hostCountry: 'Australie',
      stipendDisplay: '3 000+ AUD/mois + Scolarité',
      deadlineLabel: '30 avr. 2027',
      fieldsOfStudy: ['Agriculture', 'Mines & Ressources', 'Changement climatique', 'Politiques publiques', 'Santé'],
      summary:
        'Bourses du gouvernement australien permettant aux professionnels africains d’obtenir un Master ou une formation exécutive en Australie.',
      benefits: [
        'Frais de scolarité complets et couverture santé OSHC en Australie',
        'Allocation bimensuelle de subsistance (~3 000+ AUD/mois) et prime d’installation',
        'Billet d’avion aller-retour et programme académique introductif',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays africain éligible selon les priorités sectorielles annuelles',
        'Minimum 3 ans d’expérience professionnelle post-diplôme dans un secteur clé',
        'Engagement de retour au pays pour au moins 2 ans après les études',
      ],
      requiredDocuments: [
        'Diplôme de Licence et relevés certifiés',
        'CV détaillé et attestations de 3+ ans d’emploi',
        'Deux rapports de recommandation professionnelle et académique',
        'Plan d’impact de développement et de réintégration',
      ],
      applicationSteps: [
        'Vérifiez les domaines prioritaires de votre pays sur le portail Australia Awards Africa.',
        'Rédigez un plan d’impact clair aligné avec votre secteur ou ministère.',
        'Soumettez votre dossier sur la plateforme OASIS avant le 30 avril.',
        'Les candidats présélectionnés passent un entretien et le test d’anglais.',
      ],
    },
    'france-excellence-eiffel': {
      title: 'Programme de bourses d’excellence Eiffel (France)',
      provider: 'Ministère français de l’Europe et des Affaires étrangères (Campus France)',
      hostCountry: 'France',
      stipendDisplay: '1 181 €/mois (Master) · 1 800 € (Doctorat)',
      deadlineLabel: '08 janv. 2027',
      fieldsOfStudy: ['Ingénierie', 'Droit & Sciences politiques', 'Économie & Gestion', 'Transition écologique'],
      summary:
        'Bourse prestigieuse de l’État français attirant les meilleurs talents africains vers les Grandes Écoles et universités françaises.',
      benefits: [
        'Allocation mensuelle de 1 181 € en Master ou 1 800 € en Doctorat',
        'Billet d’avion international aller-retour et déplacements en train en France',
        'Couverture sécurité sociale et accompagnement logement via Campus France',
        'Exonération des droits d’inscription dans les établissements publics',
      ],
      eligibilityCriteria: [
        'Âge maximal de 27 ans en Master et 32 ans en Doctorat',
        'Dépôt obligatoire par un établissement d’enseignement supérieur français (pas de candidature directe)',
        'Dossier académique de tout premier plan dans une université africaine francophone ou anglophone',
      ],
      requiredDocuments: [
        'Relevés de notes des 3 dernières années et attestation de classement',
        'CV et projet professionnel (1 à 2 pages)',
        'Attestation de langue (DELF/DALF ou IELTS/MOI selon la langue du cursus)',
        'Projet de thèse et accord du directeur de thèse pour le Doctorat',
      ],
      applicationSteps: [
        'Contactez le service des relations internationales de l’université ou école française dès octobre.',
        'Soumettez votre dossier académique pour pré-validation interne Eiffel.',
        'L’établissement français transmet les candidatures retenues à Campus France début janvier.',
      ],
    },
    'ashinaga-africa-initiative': {
      title: 'Initiative Ashinaga Afrique (AAI) — Bourse de Licence',
      provider: 'Fondation Ashinaga',
      hostCountry: 'Royaume-Uni, USA, Japon & France',
      stipendDisplay: '100 % Scolarité, Logement & Voyages',
      deadlineLabel: '20 janv. 2027',
      fieldsOfStudy: ['Toutes disciplines de Licence', 'Innovation sociale', 'Ingénierie', 'Économie'],
      summary:
        'Programme international entièrement financé pour les étudiants brillants d’Afrique subsaharienne ayant perdu un ou deux parents.',
      benefits: [
        'Frais de scolarité complets dans de grandes universités au RU, aux USA, au Japon ou en France',
        'Logement, repas, allocation mensuelle, billets d’avion et assurance santé',
        'Camp de préparation académique et mentorat continu vers l’emploi',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays d’Afrique subsaharienne orphelin d’un ou des deux parents',
        'Baccalauréat ou diplôme secondaire obtenu dans les 2 dernières années parmi les 10 % meilleurs',
        'Besoin financier avéré pour poursuivre des études supérieures à l’étranger',
        'Engagement à contribuer au développement de l’Afrique subsaharienne après le diplôme',
      ],
      requiredDocuments: [
        'Relevés officiels et attestation de réussite au Bac / examen final',
        'Acte(s) de décès officiel(s) du ou des parents',
        'Deux essais sur la résilience personnelle et l’impact communautaire',
        'Lettre de recommandation académique et acte de naissance',
      ],
      applicationSteps: [
        'Choisissez votre filière linguistique (français, anglais ou japonais) sur le portail Ashinaga.',
        'Soumettez vos notes, essais et pièces familiales avant le 20 janvier.',
        'Les candidats présélectionnés passent des entretiens en ligne et un camp préparatoire.',
      ],
    },
    'mandela-washington-fellowship': {
      title: 'Mandela Washington Fellowship pour jeunes leaders africains',
      provider: 'Département d’État américain & IREX',
      hostCountry: 'États-Unis',
      stipendDisplay: 'Voyage, Logement & Allocation USA',
      deadlineLabel: '10 sept. 2027',
      fieldsOfStudy: ['Entrepreneuriat', 'Engagement civique', 'Gestion publique'],
      summary:
        'Programme intensif de six semaines dans des universités américaines suivi d’un sommet à Washington pour 700 jeunes leaders africains.',
      benefits: [
        'Institut de leadership de 6 semaines dans une université américaine de premier plan',
        'Billets aller-retour, visa J-1, hébergement, repas et allocation de séjour',
        'Participation au sommet annuel à Washington, D.C.',
        'Accès aux subventions USADF et stages professionnels optionnels aux États-Unis',
      ],
      eligibilityCriteria: [
        'Âgé de 25 à 35 ans (candidats exceptionnels de 21–24 ans considérés)',
        'Citoyen et résident de l’un des 49 pays d’Afrique subsaharienne',
        'Expérience démontrée de leadership et d’impact associatif, entrepreneurial ou public',
        'Bonne maîtrise de l’anglais (aucun test payant requis)',
      ],
      requiredDocuments: [
        'Formulaire de candidature en ligne et essais de leadership',
        'Deux lettres de recommandation professionnelle',
        'Passeport valide ou pièce d’identité nationale',
      ],
      applicationSteps: [
        'Sélectionnez un parcours : Entrepreneuriat, Engagement civique ou Gestion publique.',
        'Illustrez vos essais par des résultats mesurables dans votre communauté.',
        'Postulez avant septembre et préparez l’entretien à l’ambassade des États-Unis.',
      ],
    },
    'mo-ibrahim-leadership-fellowship': {
      title: 'Bourse de leadership de la Fondation Mo Ibrahim',
      provider: 'Fondation Mo Ibrahim & Institutions partenaires',
      hostCountry: 'Côte d’Ivoire, Éthiopie & Sénégal',
      stipendDisplay: '100 000 $ / an',
      deadlineLabel: '30 sept. 2027',
      fieldsOfStudy: ['Économie du développement', 'Politiques publiques', 'Commerce', 'Gouvernance'],
      summary:
        'Fellowship exécutif sélectif de 12 mois plaçant de hauts potentiels africains à la BAD, à la UNECA ou à l’ITC.',
      benefits: [
        'Allocation annuelle de 100 000 $ sur les 12 mois de mission',
        'Mentorat direct auprès du Président ou Secrétaire exécutif de la BAD, UNECA ou ITC',
        'Aide à la relocalisation et accès au réseau des alumni Mo Ibrahim',
      ],
      eligibilityCriteria: [
        'Ressortissant d’un pays africain âgé de moins de 40 ans (45 ans pour les femmes avec enfants)',
        'Master en économie, politiques publiques, droit ou développement international',
        'Au moins 7 ans d’expérience professionnelle pertinente',
      ],
      requiredDocuments: [
        'CV exécutif détaillé et lettre de motivation',
        'Copies des diplômes de Master et Licence',
        'Trois lettres de recommandation de cadres supérieurs',
      ],
      applicationSteps: [
        'Choisissez l’institution d’accueil (BAD à Abidjan, UNECA à Addis-Abeba ou ITC à Genève).',
        'Déposez votre dossier exécutif directement sur le portail de l’institution visée.',
        'Participez aux entretiens avec la haute direction.',
      ],
    },
    'afdb-internship-program': {
      title: 'Programme de stages de la Banque Africaine de Développement (BAD)',
      provider: 'Groupe de la Banque Africaine de Développement',
      hostCountry: 'Côte d’Ivoire & Bureaux régionaux',
      stipendDisplay: 'Allocation mensuelle + Voyage',
      deadlineLabel: '31 mars 2027',
      fieldsOfStudy: ['Finance', 'Infrastructures', 'Climat', 'Agrobusiness', 'Analyse de données'],
      summary:
        'Stage rémunéré de 3 à 6 mois pour étudiants en Master ou Doctorat au siège de la BAD à Abidjan ou dans ses bureaux régionaux.',
      benefits: [
        'Indemnité mensuelle tout au long de la mission de 3 à 6 mois',
        'Billet d’avion aller-retour pris en charge pour les stagiaires non-résidents',
        'Immersion directe dans le financement du développement en Afrique',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays membre de la BAD (priorité aux ressortissants africains)',
        'Inscrit en Master ou Doctorat (ou diplômé depuis moins d’un an)',
        'Âgé de 18 à 30 ans au moment de la candidature',
        'Maîtrise du français ou de l’anglais',
      ],
      requiredDocuments: [
        'Attestation officielle d’inscription universitaire',
        'Relevé de notes récent et CV détaillé',
        'Lettre de motivation alignée sur les priorités High 5 de la BAD',
      ],
      applicationSteps: [
        'Créez votre profil sur le portail carrières de la BAD lors des sessions 1 (janv.–mars) ou 2 (août–oct.).',
        'Téléversez votre certificat de scolarité et CV à jour.',
        'Passez l’entretien technique avec le département d’accueil.',
      ],
    },
    'cern-summer-student-program': {
      title: 'Programme d’été CERN Summer Student & Openlab',
      provider: 'Organisation européenne pour la recherche nucléaire (CERN)',
      hostCountry: 'Suisse',
      stipendDisplay: '93 CHF / jour + Vols',
      deadlineLabel: '26 janv. 2027',
      fieldsOfStudy: ['Physique', 'Informatique', 'Génie électrique', 'Mathématiques', 'Logiciel'],
      summary:
        'Séjour de recherche entièrement financé de 8 à 13 semaines à Genève pour étudiants africains en sciences, ingénierie et informatique.',
      benefits: [
        'Allocation journalière de 93 CHF (~2 800 CHF/mois) nette d’impôts',
        'Prise en charge des billets d’avion aller-retour depuis votre pays africain',
        'Assurance maladie CERN et conférences scientifiques quotidiennes',
      ],
      eligibilityCriteria: [
        'Au moins 3 années d’études universitaires validées en physique, ingénierie ou informatique',
        'Rester inscrit comme étudiant durant l’été ou obtenir son diplôme au printemps',
        'Ouvert aux étudiants africains via le quota international des États non-membres',
      ],
      requiredDocuments: [
        'Relevés de notes traduits en anglais',
        'Deux lettres de recommandation de professeurs',
        'CV technique détaillant vos projets informatiques ou de laboratoire',
      ],
      applicationSteps: [
        'Postulez sur le portail CERN SmartRecruiters avant fin janvier.',
        'Veillez à ce que vos deux professeurs téléversent leurs lettres avant la clôture.',
        'Mettez en valeur vos compétences en programmation ou expérimentation.',
      ],
    },
    'au-youth-volunteer-corps': {
      title: 'Corps des jeunes volontaires de l’Union Africaine (AU-YVC)',
      provider: 'Commission de l’Union Africaine',
      hostCountry: 'États membres de l’UA (Afrique)',
      stipendDisplay: 'Allocation mensuelle + Logement + Vols',
      deadlineLabel: '15 juin 2027',
      fieldsOfStudy: ['Éducation', 'Santé publique', 'TIC', 'Paix & Sécurité', 'Agriculture'],
      summary:
        'Échange professionnel panafricain de 12 mois déployant de jeunes diplômés africains dans un autre État membre de l’Union Africaine.',
      benefits: [
        'Formation intensive au leadership panafricain avant le déploiement',
        'Billet d’avion aller-retour vers le pays africain d’accueil',
        'Allocation mensuelle, logement et couverture médicale complète',
      ],
      eligibilityCriteria: [
        'Citoyen d’un État membre de l’Union Africaine âgé de 18 à 35 ans',
        'Titulaire d’un diplôme d’études supérieures (BTS, Licence ou plus)',
        'Au moins 1 an d’expérience bénévole ou professionnelle vérifiable',
        'Disponibilité complète de 12 mois hors de votre pays d’origine',
      ],
      requiredDocuments: [
        'Copie du passeport et carte d’identité nationale',
        'Diplôme universitaire et CV actualisé',
        'Lettre de recommandation et lettre de motivation',
      ],
      applicationSteps: [
        'Suivez l’appel annuel de la Division Jeunesse de l’UA entre avril et juin.',
        'Soumettez votre profil sur le portail AU-YVC avec vos langues maîtrisées.',
        'Passez les évaluations et entretiens virtuels.',
      ],
    },
    'global-korea-scholarship-gks': {
      title: 'Bourse gouvernementale coréenne Global Korea Scholarship (GKS)',
      provider: 'Institut national pour l’éducation internationale (NIIED)',
      hostCountry: 'Corée du Sud',
      stipendDisplay: '1 000 000 – 1 500 000 KRW / mois',
      deadlineLabel: '28 févr. 2027',
      fieldsOfStudy: ['IA & Data Science', 'Biotechnologie', 'Semi-conducteurs', 'Architecture'],
      summary:
        'Bourse du gouvernement sud-coréen couvrant scolarité, allocation mensuelle, vols et une année de langue coréenne.',
      benefits: [
        'Exonération à 100 % des frais de scolarité et 1 an de cours intensifs de coréen',
        'Allocation mensuelle de 1 000 000 KRW (Licence) ou 1 570 000 KRW (Master/Doctorat)',
        'Billet d’avion aller-retour, prime d’installation et bonus TOPIK',
      ],
      eligibilityCriteria: [
        'Citoyen d’un pays africain invité (quotas Voie Ambassade ou Voie Université)',
        'Moyenne générale équivalente à 80 % ou parmi les 20 % meilleurs',
        'Moins de 25 ans en Licence ; moins de 40 ans en Master/Doctorat',
      ],
      requiredDocuments: [
        'Formulaires GKS, lettre personnelle et projet d’études',
        'Diplômes et relevés apostillés ou légalisés par voie consulaire',
        'Deux lettres de recommandation et preuve de nationalité',
      ],
      applicationSteps: [
        'Choisissez entre la Voie Ambassade (3 universités) ou la Voie Université (1 université).',
        'Faites authentifier vos relevés auprès du Ministère des Affaires étrangères et du consulat coréen.',
        'Déposez le dossier physique fin février (Master/Doctorat) ou en septembre (Licence).',
      ],
    },
  },

  ar: {
    'mastercard-foundation-scholars': {
      title: 'برنامج منحة مؤسسة ماستركارد للقادة الأفارقة (2027/2028)',
      provider: 'مؤسسة ماستركارد والجامعات الشريكة',
      hostCountry: 'بريطانيا، كندا، أمريكا وأفريقيا',
      stipendDisplay: 'رسوم كاملة + راتب معيشة شهري',
      deadlineLabel: '31 يناير 2027',
      fieldsOfStudy: ['العلوم والتكنولوجيا', 'السياسات العامة', 'الزراعة', 'إدارة الأعمال', 'المناخ'],
      summary:
        'منحة دراسية شاملة بالكامل مخصصة للشباب الأفارقة المتفوقين أكاديمياً والملتزمين بإحداث تحول اقتصادي واجتماعي في القارة.',
      benefits: [
        'تغطية 100% من الرسوم الدراسية وكافة التكاليف الجامعية الإلزامية',
        'راتب شهري للمعيشة وسكن جامعي وبدل وجبات طعام',
        'تذاكر طيران ذهاباً وإياباً ورسوم التأشيرة ومنحة جهاز حاسوب محمول',
        'برامج تدريب قيادي وتدريب عملي مدفوع وإرشاد مهني بعد التخرج',
      ],
      eligibilityCriteria: [
        'مواطن ومقيم في إحدى دول أفريقيا جنوب الصحراء (تشجيع خاص للاجئين والنازحين)',
        'سجل أكاديمي قوي مع إثبات الحاجة المالية والقيادة المجتمعية',
        'التقديم مباشرة عبر إحدى الجامعات الشريكة (إدنبرة، أكسفورد، ماكجيل، بيركلي، ماكيريري، كيب تاون)',
        'الالتزام بالمساهمة في تنمية القارة الأفريقية بعد إتمام الدراسة',
      ],
      requiredDocuments: [
        'كشوف الدرجات الأكاديمية الرسمية وشهادات التخرج المصدقة',
        'خطابا توصية أكاديمية أو مجتمعية',
        'مقال شخصي حول القيادة والأثر المجتمعي في أفريقيا',
        'جواز سفر ساري المفعول أو بطاقة هوية وطنية',
        'إفادة الدراسة باللغة الإنجليزية (MOI) أو شهادة IELTS حسب الجامعة الشريكة',
      ],
      applicationSteps: [
        'اختر جامعة شريكة لمؤسسة ماستركارد تتناسب مع درجتك العلمية.',
        'قدّم طلب القبول الأكاديمي قبل الموعد النهائي المخصص للمنحة.',
        'أكمل نموذج التقييم المالي والقيادي الإضافي الخاص بمؤسسة ماستركارد.',
        'ارفع الشهادات المصدقة وخطابات التوصية ومقالات الأثر المجتمعي.',
        'أجرِ المقابلة الشخصية عبر الإنترنت في حال ترشيحك بين فبراير وأبريل.',
      ],
    },
    'daad-epos-germany': {
      title: 'منحة DAAD EPOS الألمانية للدراسات العليا والتنمية',
      provider: 'الهيئة الألمانية للتبادل الأكاديمي (DAAD)',
      hostCountry: 'ألمانيا',
      stipendDisplay: '992 يورو (ماجستير) · 1,300 يورو (دكتوراه)',
      deadlineLabel: '31 أغسطس 2027',
      fieldsOfStudy: ['الهندسة', 'الصحة العامة', 'الاقتصاد', 'الطاقة المتجددة', 'التخطيط العمراني'],
      summary:
        'برنامج حكومي ألماني ممول بالكامل لتدريب الخريجين والمهنيين الأفارقة في تخصصات التنمية المستدامة.',
      benefits: [
        'راتب شهري قدره 992 يورو لطلبة الماجستير و1,300 يورو لباحثي الدكتوراه',
        'إعفاء كامل من الرسوم الدراسية في الجامعات الألمانية',
        'تأمين صحي وتأمين ضد الحوادث والمسؤولية المدنية',
        'بدل سفر دولي بالإضافة إلى دورة لغة ألمانية تحضيرية لمدة شهرين',
      ],
      eligibilityCriteria: [
        'درجة البكالوريوس بتقدير مرتفع خلال السنوات الست الأخيرة',
        'خبرة عملية موثقة لا تقل عن سنتين بعد التخرج في مجال ذي صلة',
        'أن يكون المتقدم مواطناً من إحدى الدول الأفريقية النامية',
        'إجادة الإنجليزية عبر IELTS أو إفادة جامعية بالدراسة بالإنجليزية (MOI)',
      ],
      requiredDocuments: [
        'استمارة DAAD موقعة وسيرة ذاتية بصيغة Europass',
        'رسالة دافع موقعة باليد (حد أقصى صفحتان تغطي حتى 3 برامج EPOS)',
        'شهادة خبرة عمل رسمية تثبت سنتين فأكثر من العمل',
        'شهادات التخرج وكشوف الدرجات الأكاديمية المصدقة',
        'خطاب توصية من جهة العمل أو الجامعة على ورق رسمي مختوم',
      ],
      applicationSteps: [
        'راجع دليل DAAD EPOS الرسمي واختر ما يصل إلى 3 برامج دراسية متوافقة.',
        'أعد سيرة ذاتية بنظام Europass ورسالة دافع واحدة تشرح اختيارك للبرامج.',
        'احصل على شهادات خبرة عمل مختومة من جهات العمل الحالية والسابقة.',
        'ارفع ملفك مباشرة عبر بوابة الجامعة الألمانية المختارة (وليس بوابة DAAD).',
        'انتظر الترشيح الأكاديمي من الجامعة ثم الاعتماد النهائي من لجنة DAAD.',
      ],
    },
    'chevening-uk-africa': {
      title: 'منحة تشيفنينغ البريطانية للماجستير (Chevening)',
      provider: 'وزارة الخارجية والتنمية البريطانية',
      hostCountry: 'المملكة المتحدة',
      stipendDisplay: '1,347 – 1,652 جنيهاً / شهرياً',
      deadlineLabel: '02 نوفمبر 2027',
      fieldsOfStudy: ['القانون', 'الحوكمة', 'علوم البيانات', 'المالية', 'سياسات المناخ', 'الإعلام'],
      summary:
        'منحة الحكومة البريطانية الرائدة لمدة عام واحد لتمكين القادة الأفارقة الصاعدين من دراسة الماجستير في أكثر من 150 جامعة بريطانية.',
      benefits: [
        'تغطية 100% من الرسوم الدراسية للماجستير في بريطانيا',
        'راتب معيشة شهري (1,347 جنيهاً خارج لندن، و1,652 جنيهاً داخل لندن)',
        'تذاكر طيران ذهاباً وإياباً مع بدلات الوصول والمغادرة',
        'تغطية رسوم تأشيرة الطالب البريطانية وفحص السل المطلوب',
      ],
      eligibilityCriteria: [
        'مواطن من دولة أفريقية مؤهلة مع الالتزام بالعودة للوطن لمدة عامين بعد التخرج',
        'الحصول على درجة بكالوريوس تؤهل للقبول في برامج الماجستير البريطانية',
        'خبرة عمل أو تطوع تراكمية لا تقل عن سنتين (2,800 ساعة)',
        'لا يُشترط اختبار لغة عند التقديم للمنحة (تُستوفى شروط الجامعة لاحقاً)',
      ],
      requiredDocuments: [
        'أربعة مقالات تشيفنينغ (القيادة، الشبكات، الدراسة في بريطانيا، الخطة المهنية)',
        'اختيار ثلاثة برامج ماجستير بريطانية (مطلوب قبول غير مشروط بحلول يوليو)',
        'خطابا توصية سريان',
        'جواز سفر ساري وكشوف الدرجات الجامعية',
      ],
      applicationSteps: [
        'تحقق من استيفائك شرط 2,800 ساعة خبرة باستخدام حاسبة تشيفنينغ.',
        'اختر ثلاثة برامج ماجستير بريطانية وقدّم للجامعات بشكل منفصل.',
        'اكتب المقالات الأربعة (500 كلمة لكل مقال) مع ربطها بأثرك في أفريقيا.',
        'قدّم الطلب إلكترونياً قبل الموعد النهائي في نوفمبر.',
        'استعد للمقابلة الشخصية في السفارة البريطانية أو عبر الإنترنت عند الترشيح.',
      ],
    },
    'erasmus-mundus-emjmd': {
      title: 'منح إيراسموس موندوس الأوروبية للماجستير المشترك (EMJMD)',
      provider: 'المفوضية الأوروبية واتحادات الجامعات',
      hostCountry: 'عدة دول أوروبية',
      stipendDisplay: '1,400 يورو / شهرياً (24 شهراً)',
      deadlineLabel: '22 يناير 2027',
      fieldsOfStudy: ['علوم الحاسوب', 'العلوم البيئية', 'الصحة العامة', 'الروبوتات', 'الاقتصاد'],
      summary:
        'ادرس في جامعتين إلى أربع جامعات أوروبية ضمن برنامج ماجستير مشترك مع إعفاء كامل من الرسوم وراتب 1,400 يورو شهرياً.',
      benefits: [
        'راتب شهري 1,400 يورو طوال مدة البرنامج (من 12 إلى 24 شهراً)',
        'إعفاء كامل من الرسوم الدراسية في جميع الجامعات الشريكة',
        'تأمين طبي وتأمين سفر أوروبي شامل',
        'شهادة ماجستير مشتركة أو مزدوجة معترف بها في عموم أوروبا',
      ],
      eligibilityCriteria: [
        'متاحة لحاملي البكالوريوس من جميع الدول الأفريقية الـ 54',
        'يُقبل طلاب السنة النهائية بكشوف درجات مؤقتة',
        'لا يوجد حد أقصى للعمر ولا يُشترط خبرة عمل مسبقة في أغلب التخصصات',
        'تقبل العديد من البرامج شهادة لغة الدراسة (MOI) بدلاً من IELTS',
      ],
      requiredDocuments: [
        'شهادة التخرج الرسمية وكشوف الدرجات',
        'نسخة جواز السفر وإثبات الإقامة',
        'خطابا توصية ورسالة دافع',
        'إثبات اللغة الإنجليزية (IELTS أو TOEFL أو إفادة MOI حسب البرنامج)',
      ],
      applicationSteps: [
        'تصفح كتالوج EMJMD الرسمي واختر حتى 3 برامج تناسب تخصصك.',
        'تحقق من الموعد النهائي لكل اتحاد جامعي (غالباً بين ديسمبر وفبراير).',
        'ارفع رسائل الدافع والتوصيات عبر بوابة كل برنامج.',
        'أجرِ مقابلة التقييم عبر الإنترنت مع منسقي البرنامج.',
      ],
    },
    'pan-african-university-pau': {
      title: 'منحة الجامعة الأفريقية الشاملة (PAU) من الاتحاد الأفريقي',
      provider: 'مفوضية الاتحاد الأفريقي',
      hostCountry: 'كينيا، نيجيريا، الكاميرون، الجزائر',
      stipendDisplay: '750 – 1,100 دولار / شهرياً',
      deadlineLabel: '15 مارس 2027',
      fieldsOfStudy: ['المياه والطاقة', 'العلوم والابتكار', 'الحوكمة', 'علوم الحياة والأرض'],
      summary:
        'منحة الاتحاد الأفريقي الرائدة للدراسات العليا في معاهد التميز المتخصصة في كينيا والكاميرون ونيجيريا والجزائر.',
      benefits: [
        'تغطية كاملة للرسوم الدراسية من مفوضية الاتحاد الأفريقي',
        'راتب شهري (750 دولاراً للماجستير و1,100 دولار للدكتوراه) يغطي السكن والمعيشة',
        'تذكرة سفر ذهاباً وإياباً من بلدك الأفريقي إلى مقر المعهد',
        'منحة بحثية لتمويل العمل الميداني ورسالة الماجستير أو الدكتوراه',
      ],
      eligibilityCriteria: [
        'مواطن في إحدى الدول الأعضاء في الاتحاد الأفريقي (أو الجالية الأفريقية)',
        'الحد الأقصى للعمر: 30 عاماً للذكور / 35 للإناث في الماجستير؛ 35 / 40 للدكتوراه',
        'تقدير جيد جداً أو ما يعادله للقبول في الماجستير',
        'لا يُشترط IELTS؛ يكفي إجادة الإنجليزية أو الفرنسية',
      ],
      requiredDocuments: [
        'نسخ مصدقة من الشهادات الجامعية وكشوف الدرجات',
        'جواز السفر أو بطاقة الهوية الوطنية',
        'صورة شخصية ملونة واضحة',
        'ثلاثة خطابات توصية (أكاديمية ومهنية)',
        'مقترح بحثي (3 إلى 5 صفحات لمتقدمي الدكتوراه)',
      ],
      applicationSteps: [
        'حدد معهد PAU المناسب لتخصصك (كينيا أو نيجيريا أو الكاميرون أو الجزائر).',
        'أنشئ حساباً على بوابة القبول الإلكترونية للجامعة الأفريقية AU-PAU.',
        'ارفع الكشوف المصدقة وجواز السفر وخطابات التوصية.',
        'اجتز الاختبار أو المقابلة عبر الإنترنت في حال ترشيحك.',
      ],
    },
    'commonwealth-shared-uk': {
      title: 'منح الكومنولث المشتركة للطلاب الأفارقة (المملكة المتحدة)',
      provider: 'لجنة منح الكومنولث (CSC)',
      hostCountry: 'المملكة المتحدة',
      stipendDisplay: '1,378 – 1,690 جنيهاً / شهرياً',
      deadlineLabel: '05 فبراير 2027',
      fieldsOfStudy: ['التكيف المناخي', 'الأنظمة الصحية', 'التعليم', 'الهندسة', 'الأمن الغذائي'],
      summary:
        'منحة ممولة من الجامعات البريطانية ولجنة CSC للمتفوقين من دول الكومنولث الأفريقية غير القادرين على تمويل دراستهم.',
      benefits: [
        'تغطية 100% من رسوم الماجستير في الجامعات البريطانية',
        'راتب شهري (1,378 جنيهاً قياسي؛ 1,690 جنيهاً في لندن) وبدل ملابس شتوية',
        'تذاكر سفر ذهاباً وإياباً بين بلدك وبريطانيا',
        'منحة إعداد الرسالة البحثية وتنقلات الدراسة',
      ],
      eligibilityCriteria: [
        'مواطن من دولة كومنولث أفريقية (نيجيريا، غانا، كينيا، أوغندا، جنوب أفريقيا، الكاميرون، رواندا...)',
        'درجة بكالوريوس بمرتبة الشرف العليا (2:1) كحد أدنى',
        'ألا يكون قد درس أو عمل لمدة عام أو أكثر في دولة مرتفعة الدخل',
        'إثبات عدم القدرة المالية على تحمل تكاليف الدراسة في بريطانيا',
      ],
      requiredDocuments: [
        'الطلب الإلكتروني عبر بوابة CSC المركزية',
        'طلب قبول أكاديمي منفصل لدى الجامعة البريطانية المشاركة',
        'أربعة بيانات حول الأثر التنموي',
        'خطابا توصية وكشوف درجات مصدقة',
      ],
      applicationSteps: [
        'راجع القائمة السنوية للتخصصات المعتمدة لدى CSC.',
        'قدّم طلب القبول للجامعة البريطانية وبوابة CSC في نفس الوقت.',
        'ركّز في مقالاتك على الأثر التنموي ضمن المحاور الستة للجنة.',
        'تابع إشعارات الترشيح من الجامعات في مارس وأبريل.',
      ],
    },
    'mext-japan-scholarship': {
      title: 'منحة الحكومة اليابانية MEXT (مسار السفارة)',
      provider: 'وزارة التعليم والثقافة والرياضة والعلوم والتكنولوجيا اليابانية',
      hostCountry: 'اليابان',
      stipendDisplay: '117,000 – 145,000 ين / شهرياً',
      deadlineLabel: '20 مايو 2027',
      fieldsOfStudy: ['الروبوتات', 'الذكاء الاصطناعي', 'العمارة', 'التقنية الحيوية', 'الاقتصاد'],
      summary:
        'منحة حكومية يابانية مرموقة متاحة عبر السفارات اليابانية في أفريقيا لدراسة البكالوريوس والماجستير والدكتوراه.',
      benefits: [
        'إعفاء كامل من رسوم الامتحانات والتسجيل والدراسة الجامعية',
        'راتب شهري: 117,000 ين (بكالوريوس)، 144,000 ين (ماجستير)، 145,000 ين (دكتوراه)',
        'تذكرة طيران ذهاباً وإياباً بين عاصمة بلدك واليابان',
        'ستة أشهر دراسة مكثفة للغة اليابانية مجاناً عند الوصول',
      ],
      eligibilityCriteria: [
        'مواطن من دولة أفريقية تربطها علاقات دبلوماسية باليابان',
        'العمر أقل من 25 عاماً للبكالوريوس؛ وأقل من 35 عاماً للدراسات العليا',
        'معدل أكاديمي مرتفع (2.30 من 3.00 كحد أدنى حسب مقياس MEXT)',
        'لا يُشترط IELTS عند تقديم السفارة؛ تتوفر برامج بالإنجليزية واليابانية',
      ],
      requiredDocuments: [
        'نموذج MEXT وخطة الدراسة أو البحث العلمي',
        'كشوف الدرجات وشهادات التخرج المصدقة',
        'شهادة فحص طبي على النموذج الرسمي للمنحة',
        'خطاب توصية من عميد الكلية أو المشرف الأكاديمي',
      ],
      applicationSteps: [
        'حمّل استمارات التقديم من موقع السفارة اليابانية في بلدك عند فتح الباب في أبريل/مايو.',
        'سلّم الملف ورقياً أو إلكترونياً قبل الموعد المحلي للسفارة.',
        'اجتز الاختبار التحريري والمقابلة الشخصية في السفارة.',
        'اطلب خطابات القبول المبدئي من 3 جامعات يابانية بعد اجتياز الفرز الأولي.',
      ],
    },
    'turkiye-burslari-africa': {
      title: 'منحة الحكومة التركية الشاملة (Türkiye Bursları)',
      provider: 'رئاسة شؤون الأتراك في الخارج (YTB)',
      hostCountry: 'تركيا',
      stipendDisplay: '4,500 – 9,000 ليرة + سكن',
      deadlineLabel: '20 فبراير 2027',
      fieldsOfStudy: ['الطب', 'الهندسة المدنية', 'العلاقات الدولية', 'علوم الحاسوب', 'إدارة الأعمال'],
      summary:
        'منحة تركية متكاملة تشمل القبول الجامعي، الرسوم، السكن الطلابي، الطيران وسنة تحضيرية لتعلم اللغة التركية.',
      benefits: [
        'قبول جامعي مباشر وتغطية 100% للرسوم الدراسية',
        'سكن جامعي حكومي مجاني مع راتب شهري منتظم',
        'تذكرة طيران ذهاباً وإياباً وتأمين صحي شامل',
        'سنة لغة تركية مجانية بالكامل (TÖMER)',
      ],
      eligibilityCriteria: [
        'متاحة لجميع الجنسيات الأفريقية (البكالوريوس < 21 عاماً، الماجستير < 30، الدكتوراه < 35)',
        'معدل لا يقل عن 70% للبكالوريوس، 75% للدراسات العليا، 90% للطب وطب الأسنان',
        'لا يُشترط IELTS للبرامج باللغة التركية',
      ],
      requiredDocuments: [
        'صورة جواز السفر أو الهوية الوطنية',
        'الشهادة الثانوية أو الجامعية وكشوف الدرجات',
        'رسالة النوايا التي تشرح أهدافك الدراسية والمهنية',
        'خطابات توصية وشهادات SAT/GRE (اختيارية وتعزز القبول)',
      ],
      applicationSteps: [
        'سجّل حساباً على بوابة المنح التركية TBBS بين 10 يناير و20 فبراير.',
        'ارفع وثائقك الدراسية وجواز السفر وشهادات الأنشطة.',
        'اختر حتى 12 رغبة جامعية وتخصصاً في تركيا.',
        'أجرِ المقابلة الشخصية في السفارة التركية أو عبر الإنترنت.',
      ],
    },
    'lester-b-pearson-toronto': {
      title: 'منحة ليستر بيرسون الدولية (جامعة تورنتو)',
      provider: 'جامعة تورنتو',
      hostCountry: 'كندا',
      stipendDisplay: 'رسوم + سكن كامل (4 سنوات)',
      deadlineLabel: '15 يناير 2027',
      fieldsOfStudy: ['علوم الحاسوب', 'الهندسة', 'علوم الحياة', 'التجارة', 'العمارة'],
      summary:
        'أرفع منحة بكالوريوس في جامعة تورنتو الكندية للطلاب الدوليين المتفوقين المرشحين من مدارسهم الثانوية.',
      benefits: [
        'تغطية كاملة للرسوم الدراسية الدولية لمدة 4 سنوات',
        'سكن جامعي كامل وخطة وجبات طعام ورسوم جامعية إضافية',
        'بدل سنوي للكتب والمستلزمات الأكاديمية',
      ],
      eligibilityCriteria: [
        'طالب دولي في السنة النهائية من المرحلة الثانوية (البكالوريا، WAEC، KCSE، IB)',
        'ترشيح رسمي من مرشد المدرسة الثانوية أو مديرها',
        'تفوق أكاديمي وإبداع وقيادة واضحة في المدرسة أو المجتمع',
      ],
      requiredDocuments: [
        'استمارة الترشيح من إدارة المدرسة الثانوية',
        'طلب القبول عبر منصة OUAC لجامعة تورنتو',
        'كشوف الدرجات المدرسية الرسمية والدرجات المتوقعة',
        'المقالات الشخصية لمنحة بيرسون',
      ],
      applicationSteps: [
        'اطلب من مدرستك ترشيحك رسمياً خلال شهري نوفمبر وديسمبر.',
        'قدّم طلب القبول الجامعي عبر بوابة OUAC.',
        'أكمل نموذج منحة بيرسون عبر الإنترنت قبل منتصف يناير.',
      ],
    },
    'australia-awards-africa': {
      title: 'منح أستراليا لأفريقيا (الماجستير والدورات التنفيذية)',
      provider: 'وزارة الخارجية والتجارة الأسترالية (DFAT)',
      hostCountry: 'أستراليا',
      stipendDisplay: '3,000+ دولار أسترالي/شهر + الرسوم',
      deadlineLabel: '30 أبريل 2027',
      fieldsOfStudy: ['الزراعة', 'التعدين والطاقة', 'تغير المناخ', 'السياسات العامة', 'الصحة'],
      summary:
        'منح حكومية أسترالية لتأهيل المهنيين الأفارقة بدرجات الماجستير والبرامج القصيرة المتخصصة في أستراليا.',
      benefits: [
        'تغطية كاملة للرسوم الدراسية والتأمين الصحي للطلاب الدوليين (OSHC)',
        'بدل معيشة كل أسبوعين (أكثر من 3,000 دولار أسترالي شهرياً) وبدل استقرار',
        'تذكرة سفر ذهاباً وإياباً وبرنامج تمهيدي أكاديمي في أستراليا',
      ],
      eligibilityCriteria: [
        'مواطن من دولة أفريقية مؤهلة ضمن التخصصات ذات الأولوية السنوية',
        'خبرة عملية لا تقل عن 3 سنوات بعد التخرج في قطاع تنموي ذي صلة',
        'الالتزام بالعودة إلى الوطن لمدة عامين على الأقل بعد التخرج',
      ],
      requiredDocuments: [
        'شهادة البكالوريوس وكشوف الدرجات المصدقة',
        'سيرة ذاتية مفصلة وإثبات خبرة 3+ سنوات',
        'توصيتان من جهتين مهنية وأكاديمية',
        'خطة الأثر التنموي وإعادة الاندماج بعد التخرج',
      ],
      applicationSteps: [
        'تأكد من التخصصات ذات الأولوية لبلدك عبر بوابة Australia Awards Africa.',
        'أعد خطة أثر تنموي واضحة مرتبطة بعملك ومجتمعك.',
        'قدّم عبر نظام OASIS قبل 30 أبريل.',
        'يخضع المرشحون للمقابلة واختبار اللغة الإنجليزية.',
      ],
    },
    'france-excellence-eiffel': {
      title: 'منحة التميز الفرنسية إيفل (France Excellence Eiffel)',
      provider: 'وزارة الخارجية الفرنسية (Campus France)',
      hostCountry: 'فرنسا',
      stipendDisplay: '1,181 يورو (ماجستير) · 1,800 يورو (دكتوراه)',
      deadlineLabel: '08 يناير 2027',
      fieldsOfStudy: ['الهندسة', 'القانون والعلوم السياسية', 'الاقتصاد والإدارة', 'التحول البيئي'],
      summary:
        'أبرز منحة حكومية فرنسية لاستقطاب النخب الطلابية الأفريقية إلى الجامعات والمدارس العليا الفرنسية.',
      benefits: [
        'راتب شهري قدره 1,181 يورو للماجستير و1,800 يورو للدكتوراه',
        'تذكرة طيران دولية ذهاباً وإياباً وتنقلات قطار داخل فرنسا',
        'تغطية الضمان الاجتماعي ودعم السكن عبر Campus France',
        'إعفاء من رسوم التسجيل في الجامعات الحكومية الفرنسية',
      ],
      eligibilityCriteria: [
        'ألا يتجاوز العمر 27 عاماً للماجستير و32 عاماً للدكتوراه',
        'يُشترط ترشيح ملفك عبر مؤسسة تعليم عالٍ فرنسية (لا يُقبل التقديم الفردي المباشر)',
        'تفوق أكاديمي بارز في الجامعات الأفريقية الفرانكوفونية أو الأنجلوفونية',
      ],
      requiredDocuments: [
        'كشوف الدرجات لآخر 3 سنوات مع إثبات الترتيب الأكاديمي',
        'سيرة ذاتية ومشروع مهني (صفحة إلى صفحتين)',
        'شهادة لغة (DELF/DALF للفرنسية أو IELTS/MOI للبرامج الإنجليزية)',
        'مقترح أطروحة وموافقة المشرف الفرنسي للدكتوراه',
      ],
      applicationSteps: [
        'تواصل مع مكتب العلاقات الدولية بالجامعة الفرنسية المستهدفة في أكتوبر/نوفمبر.',
        'قدّم ملفك الأكاديمي للحصول على الترشيح الداخلي لمنحة إيفل.',
        'ترفع الجامعة الفرنسية ملفات المرشحين إلى Campus France قبل مطلع يناير.',
      ],
    },
    'ashinaga-africa-initiative': {
      title: 'مبادرة أشيناغا لأفريقيا (AAI) — منحة البكالوريوس',
      provider: 'مؤسسة أشيناغا',
      hostCountry: 'بريطانيا، أمريكا، اليابان وفرنسا',
      stipendDisplay: 'تغطية 100% للرسوم والسكن والسفر',
      deadlineLabel: '20 يناير 2027',
      fieldsOfStudy: ['كافة تخصصات البكالوريوس', 'الابتكار الاجتماعي', 'الهندسة', 'الاقتصاد'],
      summary:
        'برنامج بكالوريوس دولي ممول بالكامل للطلاب المتفوقين من أفريقيا جنوب الصحراء ممن فقدوا أحد الوالدين أو كليهما.',
      benefits: [
        'تغطية كاملة لرسوم البكالوريوس في جامعات مرموقة ببريطانيا أو أمريكا أو اليابان أو فرنسا',
        'السكن، الوجبات، مصروف شهري، تذاكر الطيران والتأمين الصحي',
        'معسكر إعدادي أكاديمي وإرشاد مستمر طوال سنوات الدراسة',
      ],
      eligibilityCriteria: [
        'مواطن من أفريقيا جنوب الصحراء فقد أحد والديه أو كليهما',
        'أتم المرحلة الثانوية خلال السنتين الأخيرتين ضمن أفضل 10% أكاديمياً',
        'عدم القدرة المادية على الدراسة بالخارج دون منحة كاملة',
        'الالتزام بالعودة والإسهام في نهضة أفريقيا جنوب الصحراء بعد التخرج',
      ],
      requiredDocuments: [
        'نتائج الشهادة الثانوية الرسمية',
        'شهادة أو وثيقة وفاة رسمية لأحد الوالدين أو كليهما',
        'مقالان حول المرونة الشخصية والأثر المجتمعي في أفريقيا',
        'خطاب توصية أكاديمي وشهادة الميلاد',
      ],
      applicationSteps: [
        'اختر مسار اللغة المفضل (الإنجليزية أو الفرنسية أو اليابانية) على بوابة أشيناغا.',
        'ارفع نتائجك الدراسية والمقالات والمستندات العائلية قبل 20 يناير.',
        'يخضع المتأهلون لمقابلات عبر الإنترنت ومعسكر إعداد أكاديمي.',
      ],
    },
    'mandela-washington-fellowship': {
      title: 'زمالة مانديلا واشنطن للقادة الأفارقة الشباب',
      provider: 'وزارة الخارجية الأمريكية وIREX',
      hostCountry: 'الولايات المتحدة',
      stipendDisplay: 'سفر وإقامة ومخصصات كاملة بأمريكا',
      deadlineLabel: '10 سبتمبر 2027',
      fieldsOfStudy: ['ريادة الأعمال', 'المشاركة المدنية', 'الإدارة العامة'],
      summary:
        'زمالة قيادية مكثفة لمدة 6 أسابيع في جامعات أمريكية مرموقة تتوج بقمة في واشنطن لـ 700 شاب وشابة من أفريقيا.',
      benefits: [
        'معهد قيادي لمدة 6 أسابيع في إحدى الجامعات الأمريكية الكبرى',
        'تذاكر السفر وتأشيرة J-1 والسكن والوجبات ومخصصات المعيشة',
        'المشاركة في قمة زمالة مانديلا واشنطن بالعاصمة واشنطن',
        'فرص منح من USADF وتدريب عملي اختياري لمدة 4 أسابيع',
      ],
      eligibilityCriteria: [
        'العمر بين 25 و35 عاماً (تُنظر طلبات المتميزين من 21–24 عاماً)',
        'مواطن ومقيم في إحدى الدول الـ 49 بأفريقيا جنوب الصحراء',
        'سجل حافل بالقيادة والأثر المجتمعي أو الإداري أو الريادي',
        'إجادة اللغة الإنجليزية قراءةً وكتابةً وتحدثاً (لا يتطلب اختباراً)',
      ],
      requiredDocuments: [
        'طلب التقديم الإلكتروني ومقالات القيادة',
        'خطابا توصية مهنية',
        'جواز سفر ساري أو بطاقة هوية وطنية',
      ],
      applicationSteps: [
        'اختر مسارك: الأعمال وريادة الأعمال، أو العمل المدني، أو الإدارة العامة.',
        'قدّم أمثلة ملموسة لنتائج قيادتك في مجتمعك الأفريقي.',
        'أرسل الطلب قبل سبتمبر واستعد لمقابلات السفارة الأمريكية.',
      ],
    },
    'mo-ibrahim-leadership-fellowship': {
      title: 'زمالة مؤسسة مو إبراهيم للقيادة والحوكمة',
      provider: 'مؤسسة مو إبراهيم والمؤسسات الشريكة',
      hostCountry: 'كوت ديفوار، إثيوبيا والسنغال',
      stipendDisplay: '100,000 دولار سنوياً',
      deadlineLabel: '30 سبتمبر 2027',
      fieldsOfStudy: ['اقتصاديات التنمية', 'السياسات العامة', 'التجارة', 'الحوكمة المؤسسية'],
      summary:
        'زمالة تنفيذية رفيعة لمدة 12 شهراً للعمل مباشرة مع قيادة البنك الأفريقي للتنمية أو لجنة الأمم المتحدة الاقتصادية لأفريقيا.',
      benefits: [
        'راتب سنوي قدره 100,000 دولار على مدار 12 شهراً',
        'إرشاد مباشر من رئيس أو أمين عام البنك الأفريقي للتنمية أو UNECA أو ITC',
        'دعم الانتقال والانضمام إلى شبكة خريجي مو إبراهيم',
      ],
      eligibilityCriteria: [
        'مواطن من دولة أفريقية دون سن 40 عاماً (أو 45 عاماً للنساء اللاتي لديهن أطفال)',
        'درجة ماجستير في الاقتصاد أو السياسات العامة أو القانون أو التنمية الدولية',
        'خبرة مهنية لا تقل عن 7 سنوات في مجالات ذات صلة',
      ],
      requiredDocuments: [
        'سيرة ذاتية تنفيذية مفصلة وخطاب تغطية',
        'نسخ شهادتي الماجستير والبكالوريوس',
        'ثلاثة خطابات توصية من قيادات مهنية عليا',
      ],
      applicationSteps: [
        'اختر المؤسسة المضيفة (البنك الأفريقي بأبيدجان أو UNECA بأديس أبابا أو ITC بجنيف).',
        'قدّم طلبك التنفيذي مباشرة عبر بوابة المؤسسة المستضيفة.',
        'أجرِ مقابلات التقييم المتعددة مع الإدارة العليا.',
      ],
    },
    'afdb-internship-program': {
      title: 'برنامج التدريب في البنك الأفريقي للتنمية (AfDB)',
      provider: 'مجموعة البنك الأفريقي للتنمية',
      hostCountry: 'كوت ديفوار والمكاتب الإقليمية',
      stipendDisplay: 'راتب شهري + تذكرة سفر',
      deadlineLabel: '31 مارس 2027',
      fieldsOfStudy: ['المالية', 'البنية التحتية', 'المناخ', 'الأعمال الزراعية', 'تحليل البيانات'],
      summary:
        'تدريب مدفوع من 3 إلى 6 أشهر لطلبة الماجستير والدكتوراه في المقر الرئيسي للبنك بأبيدجان أو مكاتبه الإقليمية.',
      benefits: [
        'مكافأة شهرية طوال فترة التدريب (3 إلى 6 أشهر)',
        'تذكرة طيران ذهاباً وإياباً للمتدربين من خارج دولة المقر',
        'خبرة عملية مباشرة في مشاريع التنمية والبنية التحتية القارية',
      ],
      eligibilityCriteria: [
        'مواطن من دولة عضو في البنك (الأولوية لمواطني الدول الأفريقية)',
        'مسجل حالياً في برنامج ماجستير أو دكتوراه (أو خلال عام من التخرج)',
        'العمر بين 18 و30 عاماً عند التقديم',
        'إجادة اللغة الإنجليزية أو الفرنسية',
      ],
      requiredDocuments: [
        'إفادة قيد جامعي رسمية',
        'كشف درجات حديث وسيرة ذاتية مفصلة',
        'خطاب دافع متوافق مع أولويات البنك الأفريقي للتنمية',
      ],
      applicationSteps: [
        'سجّل في بوابة التوظيف والتدريب للبنك خلال الدورة الأولى (يناير–مارس) أو الثانية (أغسطس–أكتوبر).',
        'ارفع شهادة القيد الجامعي والسيرة الذاتية المحدثة.',
        'اجتز المقابلة الفنية مع الإدارة الطالبة للتدريب.',
      ],
    },
    'cern-summer-student-program': {
      title: 'برنامج تدريب الصيف في المنظمة الأوروبية للأبحاث النووية (CERN)',
      provider: 'المنظمة الأوروبية للأبحاث النووية (CERN)',
      hostCountry: 'سويسرا',
      stipendDisplay: '93 فرنك سويسري / يوم + طيران',
      deadlineLabel: '26 يناير 2027',
      fieldsOfStudy: ['الفيزياء', 'علوم الحاسوب', 'الهندسة الكهربائية', 'الرياضيات', 'البرمجيات'],
      summary:
        'تدريب بحثي صيفي ممول بالكامل (8–13 أسبوعاً) في جنيف لطلبة البكالوريوس والماجستير في العلوم والهندسة والحاسوب من أفريقيا والعالم.',
      benefits: [
        'بدل معيشة يومي 93 فرنك سويسري (~2,800 فرنك شهرياً) معفى من الضرائب',
        'بدل سفر يغطي تذاكر الطيران ذهاباً وإياباً من بلدك الأفريقي',
        'تأمين طبي من CERN وحضور سلسلة محاضرات علمية متخصصة',
      ],
      eligibilityCriteria: [
        'إتمام 3 سنوات دراسية جامعية على الأقل في الفيزياء أو الهندسة أو الحاسوب',
        'استمرار القيد الجامعي خلال فترة الصيف (أو التخرج في فصل الربيع)',
        'متاح لطلبة الدول الأفريقية ضمن حصة الدول غير الأعضاء الدولية',
      ],
      requiredDocuments: [
        'كشوف الدرجات الأكاديمية (باللغة الإنجليزية أو مترجمة)',
        'خطابا توصية من أساتذة الجامعة',
        'سيرة ذاتية تقنية تبرز مشاريع البرمجة أو المختبر أو الهندسة',
      ],
      applicationSteps: [
        'قدّم عبر بوابة CERN SmartRecruiters قبل أواخر يناير.',
        'تأكد من رفع الأستاذين لخطابات التوصية قبل إغلاق البوابة.',
        'أبرز مهاراتك العملية في البرمجة أو المحاكاة أو الأجهزة.',
      ],
    },
    'au-youth-volunteer-corps': {
      title: 'فيلق المتطوعين الشباب بالاتحاد الأفريقي (AU-YVC)',
      provider: 'مفوضية الاتحاد الأفريقي',
      hostCountry: 'الدول الأعضاء بالاتحاد الأفريقي',
      stipendDisplay: 'راتب شهري + سكن + طيران',
      deadlineLabel: '15 يونيو 2027',
      fieldsOfStudy: ['التعليم', 'الصحة العامة', 'تكنولوجيا المعلومات', 'السلم والأمن', 'الزراعة'],
      summary:
        'برنامج تبادل مهني قاري لمدة 12 شهراً لإيفاد الخريجين الأفارقة الشباب للعمل في دولة أخرى عضو بالاتحاد الأفريقي.',
      benefits: [
        'تدريب قيادي أفريقي مكثف قبل بدء الخدمة',
        'تذكرة سفر ذهاباً وإياباً إلى الدولة الأفريقية المضيفة',
        'راتب معيشة شهري، سكن، وتأمين صحي شامل',
      ],
      eligibilityCriteria: [
        'مواطن من دولة عضو بالاتحاد الأفريقي بعمر 18 إلى 35 عاماً',
        'حامل لمؤهل ما بعد الثانوي (دبلوم أو بكالوريوس أو أعلى)',
        'خبرة تطوعية أو مهنية موثقة لا تقل عن سنة واحدة',
        'التفرغ الكامل للخدمة لمدة 12 شهراً خارج بلدك الأصلي',
      ],
      requiredDocuments: [
        'صفحة البيانات من جواز السفر والهوية الوطنية',
        'الشهادة الجامعية والسيرة الذاتية المحدثة',
        'خطاب توصية ورسالة تغطية',
      ],
      applicationSteps: [
        'تابع إعلان قسم الشباب بالاتحاد الأفريقي بين أبريل ويونيو.',
        'سجّل ملفك على بوابة AU-YVC مع تحديد اللغات التي تتقنها.',
        'اجتز التقييمات والمقابلات الشخصية عبر الإنترنت.',
      ],
    },
    'global-korea-scholarship-gks': {
      title: 'منحة الحكومة الكورية العالمية (GKS) للطلاب الأفارقة',
      provider: 'المعهد الوطني للتعليم الدولي بكوريا (NIIED)',
      hostCountry: 'كوريا الجنوبية',
      stipendDisplay: '1 – 1.5 مليون وون كوري / شهرياً',
      deadlineLabel: '28 فبراير 2027',
      fieldsOfStudy: ['الذكاء الاصطناعي', 'التقنية الحيوية', 'أشباه الموصلات', 'العمارة'],
      summary:
        'منحة الحكومة الكورية الجنوبية الشاملة للرسوم الدراسية والراتب الشهري والطيران وسنة كاملة لتعلم اللغة الكورية.',
      benefits: [
        'إعفاء 100% من الرسوم الدراسية وسنة لغة كورية مكثفة',
        'راتب شهري 1,000,000 وون (بكالوريوس) أو 1,570,000 وون (دراسات عليا)',
        'تذكرة سفر ذهاباً وإياباً، بدل استقرار، ومكافأة إتقان اختبار TOPIK',
      ],
      eligibilityCriteria: [
        'مواطن من دولة أفريقية مشمولة (عبر مسار السفارة أو مسار الجامعة)',
        'معدل تراكمي لا يقل عن 80% أو ضمن أفضل 20% من الدفعة',
        'أقل من 25 عاماً للبكالوريوس؛ وأقل من 40 عاماً للماجستير والدكتوراه',
      ],
      requiredDocuments: [
        'نماذج GKS والبيان الشخصي وخطة الدراسة',
        'شهادات وكشوف درجات مصدقة بالأبوستيل أو القنصلية',
        'خطابا توصية وإثبات جنسية المتقدم والوالدين',
      ],
      applicationSteps: [
        'اختر بين مسار السفارة (التقديم لـ 3 جامعات) أو مسار الجامعة (جامعة واحدة).',
        'صدّق الشهادات لدى وزارة الخارجية والسفارة الكورية.',
        'سلّم الملف الورقي أواخر فبراير (الدراسات العليا) أو سبتمبر (البكالوريوس).',
      ],
    },
  },
};

const GUIDE_TRANSLATIONS: Record<
  Exclude<LanguageCode, 'en'>,
  Record<string, GuideOverride>
> = {
  fr: {
    'moi-letter-guide': {
      title: 'Obtenir une dispense d’IELTS grâce à une attestation de langue (MOI)',
      readTime: '4 min de lecture',
      topic: 'Dispenses linguistiques',
      summary:
        'De nombreuses universités européennes, allemandes et britanniques acceptent une attestation officielle confirmant que votre cursus était en anglais à la place du test IELTS.',
      keyTakeaways: [
        'Vérifiez que votre licence a été enseignée à 100 % en anglais.',
        'Demandez l’attestation MOI auprès du secrétariat général avec cachet et signature officiels.',
        'Confirmez son acceptation sur le portail cible (DAAD EPOS, plusieurs cursus Erasmus Mundus et universités britanniques CSC).',
      ],
    },
    'leadership-essays-guide': {
      title: 'Rédiger des essais percutants pour Chevening et Mastercard Foundation',
      readTime: '6 min de lecture',
      topic: 'Essais de motivation',
      summary:
        'Les jurys écartent les déclarations générales. Utilisez la méthode Contexte–Action–Résultat chiffré (CAR) pour prouver votre impact.',
      keyTakeaways: [
        'Commencez par un défi concret de votre communauté ou milieu professionnel plutôt que par des généralités.',
        'Chiffrez vos résultats : nombre de bénéficiaires formés, projets lancés ou heures de bénévolat.',
        'Reliez directement les modules du Master visé à votre plan d’action en Afrique sur 3 à 5 ans.',
      ],
    },
    'transcript-apostille-guide': {
      title: 'Légalisation des relevés de notes, Apostille et équivalence WES en Afrique',
      readTime: '5 min de lecture',
      topic: 'Préparation du dossier',
      summary:
        'Des bourses comme GKS, DAAD et les admissions canadiennes exigent des relevés certifiés ou apostillés. Lancez les démarches 8 semaines à l’avance.',
      keyTakeaways: [
        'Les pays membres de la Convention de La Haye utilisent l’Apostille ; les autres passent par le Ministère des Affaires étrangères et l’ambassade.',
        'Commandez au moins 3 copies officielles sous pli fermé et numérisez-les en couleur haute résolution (300 DPI).',
        'Ajoutez si besoin une attestation officielle d’échelle de notation de votre université.',
      ],
    },
    'visa-financial-proof': {
      title: 'Entretien de visa et preuves financières pour boursiers financés à 100 %',
      readTime: '4 min de lecture',
      topic: 'Visa & Pré-départ',
      summary:
        'Même avec une bourse complète, les consulats vérifient attentivement vos garanties. Apprenez à présenter votre lettre d’attribution clairement.',
      keyTakeaways: [
        'Utilisez votre lettre officielle d’attribution mentionnant l’allocation mensuelle pour remplacer le compte bloqué Schengen ou la preuve UKVI.',
        'Préparez à l’avance le certificat médical (TB) et le casier judiciaire si exigés.',
        'Expliquez clairement vos perspectives professionnelles de retour en Afrique lors de l’entretien.',
      ],
    },
  },
  ar: {
    'moi-letter-guide': {
      title: 'الإعفاء من اختبار IELTS باستخدام خطاب إثبات لغة الدراسة (MOI)',
      readTime: '4 دقائق قراءة',
      topic: 'إعفاءات اللغة',
      summary:
        'تقبل العديد من الجامعات الألمانية والأوروبية والبريطانية خطاباً رسمياً مختوماً من جامعتك يثبت أن دراستك كانت بالإنجليزية بدلاً من دفع رسوم IELTS.',
      keyTakeaways: [
        'تأكد من أن برنامج البكالوريوس الذي أتممته قد دُرّس بنسبة 100% باللغة الإنجليزية.',
        'اطلب خطاب MOI من عمادة القبول والتسجيل على ورق رسمي يحمل الختم والتوقيع.',
        'تأكد من قبول المنحة للخطاب (تقبله منحة DAAD EPOS والعديد من مسارات إيراسموس وجامعات الكومنولث).',
      ],
    },
    'leadership-essays-guide': {
      title: 'كتابة مقالات قوية لمنحة تشيفنينغ ومؤسسة ماستركارد',
      readTime: '6 دقائق قراءة',
      topic: 'مقالات التقديم',
      summary:
        'ترفض لجان التحكيم العبارات العامة. استخدم أسلوب السياق–الإجراء–النتيجة الرقمية لإثبات أثرك القيادي بوضوح.',
      keyTakeaways: [
        'ابدأ بتحدٍ حقيقي واجهته في مجتمعك أو عملك بدلاً من السرد العام.',
        'اذكر أرقاماً ملموسة: عدد المتدربين، المبادرات المنجزة، أو ساعات التطوع.',
        'اربط مواد التخصص الذي تتقدم إليه مباشرة بخطتك المهنية في أفريقيا خلال 3 إلى 5 سنوات.',
      ],
    },
    'transcript-apostille-guide': {
      title: 'تصديق كشوف الدرجات وختم الأبوستيل ومعادلة الشهادات في أفريقيا',
      readTime: '5 دقائق قراءة',
      topic: 'جاهزية المستندات',
      summary:
        'تتطلب منح مثل GKS الكورية وDAAD الألمانية نسخاً موثقة. ابدأ إجراءات المصادقة لدى جامعتك ووزارة الخارجية قبل 8 أسابيع.',
      keyTakeaways: [
        'تستخدم الدول الموقعة على اتفاقية لاهاي ختم الأبوستيل، بينما تتطلب الدول الأخرى تصديق وزارة الخارجية والسفارة.',
        'اطلب 3 نسخ رسمية مختومة ومغلفة مع الاحتفاظ بمسح ضوئي ملون عالي الدقة (300 DPI).',
        'أرفق خطاباً رسمياً يشرح نظام الدرجات في جامعتك عند الحاجة.',
      ],
    },
    'visa-financial-proof': {
      title: 'مقابلة التأشيرة وإثبات الملاءة المالية للطلاب الحاصلين على منح كاملة',
      readTime: '4 دقائق قراءة',
      topic: 'التأشيرة والسفر',
      summary:
        'حتى مع المنحة الكاملة، تدقق القنصليات في الإثبات المالي. تعلّم كيف تقدّم خطاب التمويل الرسمي وروابط العودة بوضوح.',
      keyTakeaways: [
        'استخدم خطاب المنحة الرسمي الذي يوضح قيمة الراتب الشهري للإعفاء من الحساب البنكي المغلق في شنغن أو متطلبات UKVI.',
        'جهّز شهادة الفحص الطبي (TB) وسجل السوابق العدلية مبكراً إذا طلبتها السفارة.',
        'اعرض خطتك المهنية الواضحة في بلدك بعد التخرج أثناء مقابلة القنصلية.',
      ],
    },
  },
};

export function getLocalizedScholarship(
  item: ScholarshipItem,
  lang: LanguageCode
): ScholarshipItem {
  if (lang === 'en') return item;
  const override = SCHOLARSHIP_TRANSLATIONS[lang]?.[item.id];
  if (!override) return item;
  return {
    ...item,
    ...override,
  };
}

export function getLocalizedGuide(
  guide: GuideArticle,
  lang: LanguageCode
): GuideArticle {
  if (lang === 'en') return guide;
  const override = GUIDE_TRANSLATIONS[lang]?.[guide.id];
  if (!override) return guide;
  return {
    ...guide,
    ...override,
  };
}
