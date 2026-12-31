/* Define the academic year's roster, member profiles and portfolio order for the team page. */

export type TeamMember = {
  name: string;
  role: string;
  headshot?: `/team/${string}`;
  bio?: string;
  linkedIn?: `https://www.linkedin.com/in/${string}`;
};

type TeamSection = {
  id: string;
  name: string;
  eagerHeadshotCount?: number;
  members: readonly TeamMember[];
};

export const teamRoster: { academicYear: string; sections: readonly TeamSection[] } = {
  academicYear: "2026–2027",
  sections: [
    {
      id: "presidential",
      name: "Presidential",
      eagerHeadshotCount: 2,
      members: [
        {
          name: "Anson Chan",
          role: "President",
          headshot: "/team/anson-chan.avif",
          linkedIn: "https://www.linkedin.com/in/ansonwschan",
        },
        {
          name: "Anthea Ho",
          role: "President",
          headshot: "/team/anthea-ho.avif",
          linkedIn: "https://www.linkedin.com/in/antheaynho",
        },
        {
          name: "Chelsea Chen",
          role: "Presidential Associate",
          headshot: "/team/chelsea-chen.avif",
        },
        {
          name: "Keenan Shao",
          role: "Advisor",
          headshot: "/team/keenan-shao.avif",
          linkedIn: "https://www.linkedin.com/in/keenan-shao/",
        },
      ],
    },
    {
      id: "academic",
      name: "Academic",
      members: [
        {
          name: "Kabir Jain",
          role: "Vice President, Academic",
          headshot: "/team/kabir-jain.avif",
          linkedIn: "https://www.linkedin.com/in/kajai",
        },
        {
          name: "Thomas Siggers",
          role: "Podcast Director",
          headshot: "/team/thomas-siggers.avif",
          linkedIn: "https://www.linkedin.com/in/thomas-siggers-130ab1390",
        },
        {
          name: "Benjamin Seethaler",
          role: "Academic Associate",
          headshot: "/team/benjamin-seethaler.avif",
        },
        {
          name: "Melih Salli",
          role: "Academic Associate",
          headshot: "/team/melih-salli.avif",
        },
        {
          name: "Nikolas Kravariotis-Escuer",
          role: "Academic Associate",
          headshot: "/team/nikolas-kravariotis-escuer.avif",
          linkedIn: "https://www.linkedin.com/in/nikolas-kravariotis-escuer-b16748363",
        },
        {
          name: "Peter Wang",
          role: "Academic Associate",
          headshot: "/team/peter-wang.avif",
        },
        {
          name: "Shaunak Marde",
          role: "Academic Associate",
          headshot: "/team/shaunak-marde.avif",
        },
        {
          name: "Sriram Susarla",
          role: "Academic Associate",
          headshot: "/team/sriram-susarla.avif",
          linkedIn: "https://www.linkedin.com/in/sriram-susarla-389141385/",
        },
      ],
    },
    {
      id: "events",
      name: "Events",
      members: [
        {
          name: "Eumi Finlayson",
          role: "Vice President, Events",
          headshot: "/team/eumi-finlayson.avif",
          linkedIn: "https://www.linkedin.com/in/eumif",
        },
        {
          name: "Jireh Mirembe",
          role: "Vice President, Events",
          headshot: "/team/jireh-mirembe.avif",
        },
        {
          name: "Agamya Khurana",
          role: "Events Associate",
          headshot: "/team/agamya-khurana.avif",
          linkedIn: "https://www.linkedin.com/in/agamya-khurana-4371a621b",
        },
        {
          name: "EwaOluwa Adigun",
          role: "Events Associate",
          headshot: "/team/ewaoluwa-adigun.avif",
          linkedIn: "https://www.linkedin.com/in/ewaoluwaadigun",
        },
        {
          name: "Fin Ockelton",
          role: "Events Associate",
          headshot: "/team/fin-ockelton.avif",
          linkedIn: "https://www.linkedin.com/in/fin-ockelton-826a18430",
        },
      ],
    },
    {
      id: "research-lab",
      name: "Research Lab",
      members: [
        {
          name: "Victor Aubin",
          role: "Director, Research",
          headshot: "/team/victor-aubin.avif",
          linkedIn: "https://www.linkedin.com/in/victor-aubin-40a140297",
        },
        {
          name: "Evan Li",
          role: "Research Associate",
          headshot: "/team/evan-li.avif",
          linkedIn: "https://www.linkedin.com/in/li-evan/",
        },
        {
          name: "Mabel Chen",
          role: "Research Associate",
          headshot: "/team/mabel-chen.avif",
          linkedIn: "https://www.linkedin.com/in/mabelchen-",
        },
        {
          name: "Matheus Lima",
          role: "Research Associate",
          headshot: "/team/matheus-lima.avif",
          linkedIn: "https://www.linkedin.com/in/matheus-sousa-lima-260333290",
        },
        {
          name: "Melina Church",
          role: "Research Associate",
          headshot: "/team/melina-church.avif",
        },
        {
          name: "Praneeth Jayasinghe",
          role: "Research Associate",
          headshot: "/team/praneeth-jayasinghe.avif",
          linkedIn: "https://www.linkedin.com/in/praneeth-jayasinghe/",
        },
        {
          name: "Sebastian Chen-McDermott",
          role: "Research Associate",
          headshot: "/team/sebastian-chen-mcdermott.avif",
          linkedIn: "https://www.linkedin.com/in/sebastian-chen-mcdermott-a0b718390",
        },
        {
          name: "Steffen Tan",
          role: "Research Associate",
          headshot: "/team/steffen-tan.avif",
          linkedIn: "https://www.linkedin.com/in/steffentan",
        },
        {
          name: "Thomas Planche-Breton",
          role: "Research Associate",
          headshot: "/team/thomas-planche-breton.avif",
          linkedIn: "https://www.linkedin.com/in/thomasplanchebreton2027",
        },
        {
          name: "Yibo Zhao",
          role: "Research Associate",
          headshot: "/team/yibo-zhao.avif",
        },
      ],
    },
    {
      id: "marketing",
      name: "Marketing",
      members: [
        {
          name: "Victoria Chen",
          role: "Vice President, Marketing",
          headshot: "/team/victoria-chen.avif",
        },
        {
          name: "Minh Anh Pham",
          role: "Associate Vice President, Marketing",
          headshot: "/team/minh-anh-pham.avif",
        },
        {
          name: "Ivy Ma",
          role: "Digital Marketing Director",
          headshot: "/team/ivy-ma.avif",
          linkedIn: "https://www.linkedin.com/in/ivy-ma-4315503a7",
        },
        {
          name: "Youyou Zhao",
          role: "Digital Marketing Director",
          headshot: "/team/youyou-zhao.avif",
          linkedIn: "https://www.linkedin.com/in/youyou-z-852b61392",
        },
        {
          name: "George Li",
          role: "Website Director",
          headshot: "/team/george-li.avif",
        },
      ],
    },
    {
      id: "finance",
      name: "Finance",
      members: [
        {
          name: "Gangga Dewi",
          role: "Vice President, Finance",
          headshot: "/team/gangga-dewi.avif",
          linkedIn: "https://www.linkedin.com/in/gangga-dewi",
        },
        {
          name: "Kezia Wijaya",
          role: "Strategic Partnerships Director",
          headshot: "/team/kezia-wijaya.avif",
        },
        {
          name: "Sougui Abakar",
          role: "Strategic Partnerships Director",
          headshot: "/team/sougui-abakar.avif",
          linkedIn: "https://www.linkedin.com/in/sougui-abakar-41514a406",
        },
      ],
    },
  ],
};
