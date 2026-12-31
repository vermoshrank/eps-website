# Language, Logic, and Non-Existence: Bertrand Russell’s Theory of Descriptions

Philosophy of language often creates philosophical confusion when grammatical sentences do not reflect their logical meaning. A primary example of this is when sentences refer to an object that does not exist in the physical world. In ‘*On Denoting’*, Bertrand Russell discusses many philosophical issues, including the sentence "The present king of France is bald". At first glance, this sentence appears to be grammatically correct, yet it presents a major philosophical puzzle since France does not have a current monarch. Russell explains why the sentence "The present king of France is bald" is meaningful even though it is factually incorrect. Russell’s analytical framework uses formal logic and philosophy of language to argue that both the grammatical structure of a sentence and logical form can contradict each other and coexist.

Many philosophers, such as Alexius Meinong, would have argued that if a denoting phrase is grammatically correct, then it must refer to an object for the phrase to have meaning. To account for phrases that do not point to a physical reality, Meinong proposed that objects can have “subsistence” (denotes an object that has no temporal being) or “being” without needing physical “existence” (Abel, 2020). Under Meinong’s view, terms such as “the round square”, “the golden mountain”, or “the present king of France is bald” must subsist so that we can make meaningful claims about them. However, Russell criticized this claim, indicating that Meinong’s theory points to critical logical problems. For example, if the round square exists as an object, the object must be both round and not round at the same time.

In this case, the question is whether "the present king of France is bald." Russell's argument to this problem is that the meaning of a denoting phrase is not necessarily the same as the object it refers to. To prove that the sentence "The present king of France is bald" is false, Russell provides a logical analysis: There exists exactly one present king of France, and that individual is bald.

More formally, Russell's analysis requires three conditions:

$$
\exists x(Kx\wedge \forall y(Ky\rightarrow y=x)\wedge Bx)
$$

Break down each component in prose:

1. $\exists x(Kx)$: There is at least one $x$ such that $x$ is a King of France.
2. $\forall y(Ky\rightarrow y=x)$: For any $y$, if $y$ is a King of France, $y$ is identical to $x$ (uniqueness condition).
3. $Bx$: That $x$ has the property of being bald.

Russell's argument is that the sentence is false because the first condition is not satisfied. There is no present king of France. Therefore, there is no individual who can satisfy all three conditions. This demonstrates that a denoting phrase can have meaning without referring to an existing object.

Additionally, Russell makes another argument called the law of excluded middle, which states that either "A is B" or "A is not B" must be true. Therefore, either "The present king of France is bald" or "The present king of France is not bald" must be true. However, Russell's analysis requires us to distinguish between these two statements and the actual logical negation of the original sentence.

According to Russell, the statement "The present king of France is bald" is false because no present king of France exists. However, the statement "The present king of France is not bald" is also false if we interpret it as saying that there is exactly one present king of France who is not bald. The absence of the present king of France prevents either sentence from being logically satisfied. Nevertheless, this does not violate the law of excluded middle. Russel resolves the dilemma by introducing the distinction between primary (narrow) scope and secondary (wide) scope negation. The interpretation of negation depends on where the word ‘not’ is placed in the sentence.

* **Primary (Narrow) Scope:** The negation attaches directly to the predicate *baldness*:

  $$
  \exists x(Kx\wedge \forall y(Ky\rightarrow y=x)\wedge \neg Bx)
  $$

  This translates to: "There exists a unique present king of France, and he is not bald." This statement is false because the existence claim fails.

* **Secondary (Wide) Scope:** The negation applies to the entire statement, whether something exists:

  $$
  \neg \exists x(Kx\wedge \forall y(Ky\rightarrow y=x)\wedge Bx)
  $$

  This translates to: "It is not the case that there exists a unique present king of France who is bald."

The actual logical negation of "The present king of France is bald" is that it is not the case that there exists exactly one present king of France who is bald. This statement is true because no present king of France exists. Therefore, the original statement and its logical negation do not contradict the law of excluded middle.

In conclusion, Russell demonstrates that a denoting phrase can have meaning without referring to an existing object. Through his logical analysis, he explains why the statement "The present king of France is bald" is false while avoiding the logical problems Meinong’s theory faces. Furthermore, by distinguishing between primary and secondary logic, Russell proves how the law of excluded middle remains valid by showing that the logical negation of the sentence applies to the entire sentence. His theory ultimately demonstrates that the grammatical structure of a sentence is not always the same as its underlying logical structure.

## Bibliography

Russell, B. (1905). On Denoting. *Mind*, *14*(56), 479–493. [http\://www\.jstor.org/stable/2248381](http://www.jstor.org/stable/2248381)

C, A. (2020, May 5). *Is Alexius Meinong’s theory of objects valid?* A Philosopher’s Stone. [https\://medium.com/the-philosophers-stone/is-alexius-meinongs-ontology-valid-220ac428593d](https://medium.com/the-philosophers-stone/is-alexius-meinongs-ontology-valid-220ac428593d)
