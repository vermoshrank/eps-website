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
  featuredCount?: number;
  members: readonly TeamMember[];
};

export const teamRoster: { academicYear: string; sections: readonly TeamSection[] } = {
  academicYear: "2026–2027",
  sections: [
    {
      id: "presidential",
      name: "Presidential",
      featuredCount: 2,
      members: [
        {
          name: "Anson Chan",
          role: "President",
          headshot: "/team/anson-chan.avif",
        },
        {
          name: "Anthea Ho",
          role: "President",
          headshot: "/team/anthea-ho.avif",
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
        },
        {
          name: "Thomas Siggers",
          role: "Podcast Director",
          headshot: "/team/thomas-siggers.avif",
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
        },
        {
          name: "EwaOluwa Adigun",
          role: "Events Associate",
          headshot: "/team/ewaoluwa-adigun.avif",
        },
        {
          name: "Fin Ockelton",
          role: "Events Associate",
          headshot: "/team/fin-ockelton.avif",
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
        },
        {
          name: "Evan Li",
          role: "Research Associate",
          headshot: "/team/evan-li.avif",
        },
        {
          name: "Mabel Chen",
          role: "Research Associate",
          headshot: "/team/mabel-chen.avif",
        },
        {
          name: "Matheus Lima",
          role: "Research Associate",
          headshot: "/team/matheus-lima.avif",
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
        },
        {
          name: "Sebastian Chen-McDermott",
          role: "Research Associate",
          headshot: "/team/sebastian-chen-mcdermott.avif",
        },
        {
          name: "Steffen Tan",
          role: "Research Associate",
          headshot: "/team/steffen-tan.avif",
        },
        {
          name: "Thomas Planche-Breton",
          role: "Research Associate",
          headshot: "/team/thomas-planche-breton.avif",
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
        },
        {
          name: "Youyou Zhao",
          role: "Digital Marketing Director",
          headshot: "/team/youyou-zhao.avif",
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
        },
      ],
    },
  ],
};
